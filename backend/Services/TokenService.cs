namespace Santorini.Accounting.Api.Services;

using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Protocols;
using Microsoft.IdentityModel.Protocols.OpenIdConnect;
using Microsoft.IdentityModel.Tokens;
using Santorini.Accounting.Api.Data;
using Santorini.Accounting.Api.Dtos.Auth;
using Santorini.Accounting.Api.Models;
using Santorini.Accounting.Api.Options;

public class TokenService : ITokenService
{
    private readonly AppDbContext _db;
    private readonly JwtOptions _jwtOptions;
    private readonly OAuthOptions _oauthOptions;
    private readonly ILogger<TokenService> _logger;
    private readonly ConfigurationManager<OpenIdConnectConfiguration> _configurationManager;

    public TokenService(
        AppDbContext db,
        IOptions<JwtOptions> jwtOptions,
        IOptions<OAuthOptions> oauthOptions,
        ILogger<TokenService> logger)
    {
        _db = db;
        _jwtOptions = jwtOptions.Value;
        _oauthOptions = oauthOptions.Value;
        _logger = logger;
        
        var documentRetriever = new HttpDocumentRetriever { RequireHttps = _oauthOptions.Authority.StartsWith("https") };
        _configurationManager = new ConfigurationManager<OpenIdConnectConfiguration>(
            $"{_oauthOptions.Authority.TrimEnd('/')}/.well-known/openid-configuration",
            new OpenIdConnectConfigurationRetriever(),
            documentRetriever);
    }

    public async Task<ExchangeResponse> ExchangeAsync(ExchangeRequest request, string? clientIp, string? userAgent, string? correlationId, CancellationToken cancellationToken)
    {
        ClaimsPrincipal? principal = null;
        try
        {
            var config = await _configurationManager.GetConfigurationAsync(cancellationToken);
            var validationParameters = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidIssuer = _oauthOptions.Authority,
                ValidateAudience = true,
                ValidAudience = _oauthOptions.ClientId,
                ValidateIssuerSigningKey = true,
                IssuerSigningKeys = config.SigningKeys,
                ValidateLifetime = true
            };

            var handler = new JwtSecurityTokenHandler();
            principal = handler.ValidateToken(request.ProviderToken, validationParameters, out var _);
        }
        catch (Exception ex)
        {
            await LogLoginFailureAsync("Invalid provider token: " + ex.Message, clientIp, userAgent, correlationId, cancellationToken);
            throw new UnauthorizedAccessException("Invalid provider token");
        }

        var subject = principal.FindFirstValue(ClaimTypes.NameIdentifier) ?? principal.FindFirstValue("sub");
        if (string.IsNullOrEmpty(subject))
        {
            await LogLoginFailureAsync("Missing sub claim", clientIp, userAgent, correlationId, cancellationToken);
            throw new UnauthorizedAccessException("Invalid token claims");
        }

        var jti = Guid.NewGuid().ToString();
        var expiresAt = DateTimeOffset.UtcNow.AddMinutes(_jwtOptions.ExpiryMinutes);
        
        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, subject),
            new Claim(JwtRegisteredClaimNames.Jti, jti),
            new Claim("role", "Admin") // MVP 1: assume all valid OIDC users are admin
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtOptions.SigningKey));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _jwtOptions.Issuer,
            audience: _jwtOptions.Audience,
            claims: claims,
            expires: expiresAt.UtcDateTime,
            signingCredentials: creds
        );

        var tokenString = new JwtSecurityTokenHandler().WriteToken(token);

        _db.IssuedTokens.Add(new IssuedToken
        {
            Id = Guid.Parse(jti),
            Subject = subject,
            ExpiresAt = expiresAt
        });

        _db.LoginLogs.Add(new LoginLog
        {
            Subject = subject,
            Name = principal.FindFirstValue("name"),
            Email = principal.FindFirstValue("email"),
            Success = true,
            ClientIp = clientIp,
            UserAgent = userAgent,
            CorrelationId = correlationId
        });

        await _db.SaveChangesAsync(cancellationToken);
        _logger.LogInformation("Successfully issued token for {Subject}", subject);

        return new ExchangeResponse(tokenString, expiresAt);
    }

    public async Task RevokeAsync(string jti, string reason, CancellationToken cancellationToken)
    {
        if (Guid.TryParse(jti, out var jtiGuid))
        {
            var token = await _db.IssuedTokens.FirstOrDefaultAsync(t => t.Id == jtiGuid, cancellationToken);
            if (token != null && token.RevokedAt == null)
            {
                token.RevokedAt = DateTimeOffset.UtcNow;
                token.RevocationReason = reason;
                await _db.SaveChangesAsync(cancellationToken);
            }
        }
    }

    public async Task<bool> IsRevokedAsync(string jti, CancellationToken cancellationToken)
    {
        if (Guid.TryParse(jti, out var jtiGuid))
        {
            var token = await _db.IssuedTokens.AsNoTracking().FirstOrDefaultAsync(t => t.Id == jtiGuid, cancellationToken);
            if (token == null) return true;
            return token.RevokedAt != null;
        }
        return true;
    }

    private async Task LogLoginFailureAsync(string reason, string? ip, string? ua, string? corrId, CancellationToken ct)
    {
        _logger.LogWarning("Login failed: {Reason}", reason);
        _db.LoginLogs.Add(new LoginLog
        {
            Success = false,
            FailureReason = reason,
            ClientIp = ip,
            UserAgent = ua,
            CorrelationId = corrId
        });
        await _db.SaveChangesAsync(ct);
    }
}

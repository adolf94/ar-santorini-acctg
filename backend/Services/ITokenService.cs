namespace Santorini.Accounting.Api.Services;

using Santorini.Accounting.Api.Dtos.Auth;

public interface ITokenService
{
    Task<ExchangeResponse> ExchangeAsync(ExchangeRequest request, string? clientIp, string? userAgent, string? correlationId, CancellationToken cancellationToken);
    Task RevokeAsync(string jti, string reason, CancellationToken cancellationToken);
    Task<bool> IsRevokedAsync(string jti, CancellationToken cancellationToken);
}

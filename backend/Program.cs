using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using Santorini.Accounting.Api.Data;
using Santorini.Accounting.Api.Options;
using Santorini.Accounting.Api.Services;
using System.Text;

var builder = FunctionsApplication.CreateBuilder(args);

builder.ConfigureFunctionsWebApplication();

// Options
builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("Jwt"));
builder.Services.Configure<OAuthOptions>(builder.Configuration.GetSection("OAuth"));

// DbContext
var cosmosConnectionString = builder.Configuration.GetConnectionString("Cosmos") ?? "AccountEndpoint=https://localhost:8081/;AccountKey=C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw==";
var databaseName = builder.Configuration["CosmosDatabaseName"] ?? "SantoriniAccounting";
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseCosmos(cosmosConnectionString, databaseName));

// Services
builder.Services.AddScoped<ITokenService, TokenService>();
builder.Services.AddScoped<IAccountingService, AccountingService>();

// JWT Auth for internal
var jwtSigningKey = builder.Configuration["Jwt:SigningKey"] ?? "default_dev_key_must_be_changed_in_prod_with_at_least_32_bytes";
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "santorini-api",
            ValidateAudience = true,
            ValidAudience = builder.Configuration["Jwt:Audience"] ?? "santorini-frontend",
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSigningKey)),
            ValidateLifetime = true,
            RoleClaimType = "role"
        };

        options.Events = new JwtBearerEvents
        {
            OnTokenValidated = async context =>
            {
                var jti = context.Principal?.FindFirst("jti")?.Value;
                if (!string.IsNullOrEmpty(jti))
                {
                    // Access RequestServices from HttpContext
                    var tokenService = context.HttpContext.RequestServices.GetRequiredService<ITokenService>();
                    if (await tokenService.IsRevokedAsync(jti, context.HttpContext.RequestAborted))
                    {
                        context.Fail("Token is revoked or invalid.");
                    }
                }
            }
        };
    });

builder.Services.AddAuthorization();

builder.Build().Run();

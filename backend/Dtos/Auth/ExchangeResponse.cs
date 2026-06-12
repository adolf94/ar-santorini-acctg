namespace Santorini.Accounting.Api.Dtos.Auth;

public record ExchangeResponse(string AccessToken, DateTimeOffset ExpiresAt);

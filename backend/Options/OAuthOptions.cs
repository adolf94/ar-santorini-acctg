namespace Santorini.Accounting.Api.Options;

public class OAuthOptions
{
    public string Authority { get; set; } = string.Empty; // e.g., https://ar-oauth2.example.com
    public string ClientId { get; set; } = string.Empty;
}

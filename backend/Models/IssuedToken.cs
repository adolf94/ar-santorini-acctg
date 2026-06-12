namespace Santorini.Accounting.Api.Models;

public class IssuedToken : BaseEntity
{
    public required string Subject { get; set; }
    public DateTimeOffset ExpiresAt { get; set; }
    public DateTimeOffset? RevokedAt { get; set; }
    public string? RevocationReason { get; set; }
}

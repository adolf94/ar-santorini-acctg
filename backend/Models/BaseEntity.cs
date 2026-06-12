namespace Santorini.Accounting.Api.Models;

public abstract class BaseEntity
{
    public Guid Id { get; set; }
    public string TenantId { get; set; } = "santorini-hoa"; // Defaulting for MVP 1 single tenant
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
    public string? CreatedBy { get; set; }
    public string? UpdatedBy { get; set; }
}

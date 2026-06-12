namespace Santorini.Accounting.Api.Models;

public class JournalLine : BaseEntity
{
    public Guid JournalEntryId { get; set; }
    public Guid AccountId { get; set; }
    public decimal Amount { get; set; }
    public bool IsDebit { get; set; }
    public string? Description { get; set; }
}

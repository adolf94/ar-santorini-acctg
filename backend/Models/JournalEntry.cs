namespace Santorini.Accounting.Api.Models;

public class JournalEntry : BaseEntity
{
    public DateTimeOffset Date { get; set; }
    public required string Description { get; set; }
    public string? Reference { get; set; } // e.g., Invoice Number, Check Number
    
    public List<JournalLine> Lines { get; set; } = new();
}

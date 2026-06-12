namespace Santorini.Accounting.Api.Models;

public class Account : BaseEntity
{
    public required string Name { get; set; }
    public required string Code { get; set; } // e.g., "1000", "2000"
    public required string Type { get; set; } // Asset, Liability, Equity, Revenue, Expense
    public required string NormalBalance { get; set; } // Debit, Credit
    public string? Description { get; set; }
}

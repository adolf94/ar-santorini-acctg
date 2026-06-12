namespace Santorini.Accounting.Api.Services;

using Microsoft.EntityFrameworkCore;
using Santorini.Accounting.Api.Data;
using Santorini.Accounting.Api.Dtos.Accounting;
using Santorini.Accounting.Api.Models;

public class AccountingService : IAccountingService
{
    private readonly AppDbContext _db;

    public AccountingService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<AccountDto> CreateAccountAsync(CreateAccountRequest request, string tenantId, CancellationToken cancellationToken)
    {
        if (await _db.Accounts.AnyAsync(a => a.Code == request.Code && a.TenantId == tenantId, cancellationToken))
            throw new InvalidOperationException($"Account with code {request.Code} already exists.");

        var account = new Account
        {
            TenantId = tenantId,
            Name = request.Name,
            Code = request.Code,
            Type = request.Type,
            NormalBalance = request.NormalBalance,
            Description = request.Description
        };

        _db.Accounts.Add(account);
        await _db.SaveChangesAsync(cancellationToken);

        return new AccountDto(account.Id, account.Name, account.Code, account.Type, account.NormalBalance, account.Description);
    }

    public async Task<List<AccountDto>> GetAccountsAsync(string tenantId, CancellationToken cancellationToken)
    {
        var accounts = await _db.Accounts
            .AsNoTracking()
            .Where(a => a.TenantId == tenantId)
            .OrderBy(a => a.Code)
            .ToListAsync(cancellationToken);

        return accounts.Select(a => new AccountDto(a.Id, a.Name, a.Code, a.Type, a.NormalBalance, a.Description)).ToList();
    }

    public async Task<JournalEntryDto> PostJournalAsync(PostJournalRequest request, string tenantId, CancellationToken cancellationToken)
    {
        if (request.Lines == null || request.Lines.Count < 2)
            throw new ArgumentException("A journal entry must have at least two lines.");

        decimal debits = request.Lines.Where(l => l.IsDebit).Sum(l => l.Amount);
        decimal credits = request.Lines.Where(l => !l.IsDebit).Sum(l => l.Amount);

        if (debits != credits)
            throw new InvalidOperationException($"Journal entry must balance. Debits: {debits}, Credits: {credits}");

        var entryId = Guid.NewGuid();
        var entry = new JournalEntry
        {
            Id = entryId,
            TenantId = tenantId,
            Date = DateTimeOffset.UtcNow,
            Description = request.Description,
            Reference = request.Reference,
            Lines = request.Lines.Select(l => new JournalLine
            {
                Id = Guid.NewGuid(),
                TenantId = tenantId,
                JournalEntryId = entryId,
                AccountId = l.AccountId,
                Amount = l.Amount,
                IsDebit = l.IsDebit,
                Description = l.Description
            }).ToList()
        };

        _db.JournalEntries.Add(entry);
        
        await _db.SaveChangesAsync(cancellationToken);

        var lineDtos = entry.Lines.Select(l => new JournalLineDto(l.Id, l.AccountId, l.Amount, l.IsDebit, l.Description)).ToList();
        return new JournalEntryDto(entry.Id, entry.Date, entry.Description, entry.Reference, lineDtos);
    }

    public async Task<List<JournalEntryDto>> GetJournalsAsync(string tenantId, CancellationToken cancellationToken)
    {
        // For Cosmos DB we might want to manually load lines if Include has limitations,
        // but EF Core 9 supports basic joins if they are mapped with HasOne/HasMany.
        // Let's assume JournalEntry has a navigation property (we added `public List<JournalLine> Lines { get; set; } = new();` but didn't define FK explicitly in OnModelCreating, convention should find it).
        var entries = await _db.JournalEntries
            .AsNoTracking()
            .Include(j => j.Lines)
            .Where(j => j.TenantId == tenantId)
            .OrderByDescending(j => j.Date)
            .Take(100)
            .ToListAsync(cancellationToken);

        return entries.Select(e => new JournalEntryDto(
            e.Id, 
            e.Date, 
            e.Description, 
            e.Reference, 
            e.Lines.Select(l => new JournalLineDto(l.Id, l.AccountId, l.Amount, l.IsDebit, l.Description)).ToList()
        )).ToList();
    }
}

namespace Santorini.Accounting.Api.Services;

using Santorini.Accounting.Api.Dtos.Accounting;

public interface IAccountingService
{
    Task<AccountDto> CreateAccountAsync(CreateAccountRequest request, string tenantId, CancellationToken cancellationToken);
    Task<List<AccountDto>> GetAccountsAsync(string tenantId, CancellationToken cancellationToken);
    Task<JournalEntryDto> PostJournalAsync(PostJournalRequest request, string tenantId, CancellationToken cancellationToken);
    Task<List<JournalEntryDto>> GetJournalsAsync(string tenantId, CancellationToken cancellationToken);
}

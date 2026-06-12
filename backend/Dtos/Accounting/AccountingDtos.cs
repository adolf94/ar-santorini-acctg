namespace Santorini.Accounting.Api.Dtos.Accounting;

public record CreateAccountRequest(string Name, string Code, string Type, string NormalBalance, string? Description);
public record AccountDto(Guid Id, string Name, string Code, string Type, string NormalBalance, string? Description);

public record PostJournalRequest(string Description, string? Reference, List<JournalLineRequest> Lines);
public record JournalLineRequest(Guid AccountId, decimal Amount, bool IsDebit, string? Description);

public record JournalEntryDto(Guid Id, DateTimeOffset Date, string Description, string? Reference, List<JournalLineDto> Lines);
public record JournalLineDto(Guid Id, Guid AccountId, decimal Amount, bool IsDebit, string? Description);

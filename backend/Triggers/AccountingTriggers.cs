namespace Santorini.Accounting.Api.Triggers;

using System.Net;
using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;
using Santorini.Accounting.Api.Dtos.Accounting;
using Santorini.Accounting.Api.Services;

public class AccountingTriggers
{
    private readonly IAccountingService _accountingService;
    private readonly ILogger<AccountingTriggers> _logger;

    public AccountingTriggers(IAccountingService accountingService, ILogger<AccountingTriggers> logger)
    {
        _accountingService = accountingService;
        _logger = logger;
    }

    [Function("CreateAccount")]
    public async Task<HttpResponseData> CreateAccount(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "accounting/accounts")] HttpRequestData req,
        FunctionContext executionContext)
    {
        var body = await new StreamReader(req.Body).ReadToEndAsync();
        var request = JsonSerializer.Deserialize<CreateAccountRequest>(body, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase });

        if (request == null) return req.CreateResponse(HttpStatusCode.BadRequest);

        try
        {
            var result = await _accountingService.CreateAccountAsync(request, "santorini-hoa", executionContext.CancellationToken);
            var response = req.CreateResponse(HttpStatusCode.Created);
            await response.WriteAsJsonAsync(result);
            return response;
        }
        catch (InvalidOperationException ex)
        {
            var badRes = req.CreateResponse(HttpStatusCode.BadRequest);
            await badRes.WriteStringAsync(ex.Message);
            return badRes;
        }
    }

    [Function("GetAccounts")]
    public async Task<HttpResponseData> GetAccounts(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "accounting/accounts")] HttpRequestData req,
        FunctionContext executionContext)
    {
        var accounts = await _accountingService.GetAccountsAsync("santorini-hoa", executionContext.CancellationToken);
        var response = req.CreateResponse(HttpStatusCode.OK);
        await response.WriteAsJsonAsync(accounts);
        return response;
    }

    [Function("PostJournal")]
    public async Task<HttpResponseData> PostJournal(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "accounting/journals")] HttpRequestData req,
        FunctionContext executionContext)
    {
        var body = await new StreamReader(req.Body).ReadToEndAsync();
        var request = JsonSerializer.Deserialize<PostJournalRequest>(body, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase });

        if (request == null) return req.CreateResponse(HttpStatusCode.BadRequest);

        try
        {
            var result = await _accountingService.PostJournalAsync(request, "santorini-hoa", executionContext.CancellationToken);
            var response = req.CreateResponse(HttpStatusCode.Created);
            await response.WriteAsJsonAsync(result);
            return response;
        }
        catch (Exception ex)
        {
            var badRes = req.CreateResponse(HttpStatusCode.BadRequest);
            await badRes.WriteStringAsync(ex.Message);
            return badRes;
        }
    }

    [Function("GetJournals")]
    public async Task<HttpResponseData> GetJournals(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "accounting/journals")] HttpRequestData req,
        FunctionContext executionContext)
    {
        var journals = await _accountingService.GetJournalsAsync("santorini-hoa", executionContext.CancellationToken);
        var response = req.CreateResponse(HttpStatusCode.OK);
        await response.WriteAsJsonAsync(journals);
        return response;
    }
}

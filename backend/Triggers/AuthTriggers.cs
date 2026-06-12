namespace Santorini.Accounting.Api.Triggers;

using System.Net;
using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;
using Santorini.Accounting.Api.Dtos.Auth;
using Santorini.Accounting.Api.Services;

public class AuthTriggers
{
    private readonly ITokenService _tokenService;
    private readonly ILogger<AuthTriggers> _logger;

    public AuthTriggers(ITokenService tokenService, ILogger<AuthTriggers> logger)
    {
        _tokenService = tokenService;
        _logger = logger;
    }

    [Function("Exchange")]
    public async Task<HttpResponseData> Exchange(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "auth/exchange")] HttpRequestData req,
        FunctionContext executionContext)
    {
        var body = await new StreamReader(req.Body).ReadToEndAsync();
        ExchangeRequest? request;
        try
        {
            request = JsonSerializer.Deserialize<ExchangeRequest>(body, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase });
        }
        catch
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }

        if (request == null || string.IsNullOrEmpty(request.ProviderToken))
        {
            var badRes = req.CreateResponse(HttpStatusCode.BadRequest);
            await badRes.WriteStringAsync("Invalid request body");
            return badRes;
        }

        var ip = req.Headers.TryGetValues("X-Forwarded-For", out var ips) ? ips.FirstOrDefault() : "unknown";
        var ua = req.Headers.TryGetValues("User-Agent", out var uas) ? uas.FirstOrDefault() : "unknown";
        var corrId = executionContext.InvocationId;

        try
        {
            var responseDto = await _tokenService.ExchangeAsync(request, ip, ua, corrId, executionContext.CancellationToken);
            var response = req.CreateResponse(HttpStatusCode.OK);
            await response.WriteAsJsonAsync(responseDto);
            return response;
        }
        catch (UnauthorizedAccessException)
        {
            return req.CreateResponse(HttpStatusCode.Unauthorized);
        }
    }
}

namespace Santorini.Accounting.Api.Models;

public class LoginLog : BaseEntity
{
    public string? Subject { get; set; }
    public string? Name { get; set; }
    public string? Email { get; set; }
    public bool Success { get; set; }
    public string? FailureReason { get; set; }
    public string? ClientIp { get; set; }
    public string? UserAgent { get; set; }
    public string? CorrelationId { get; set; }
}

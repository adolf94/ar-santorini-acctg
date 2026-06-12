namespace Santorini.Accounting.Api.Data;

using Microsoft.EntityFrameworkCore;
using Santorini.Accounting.Api.Models;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Account> Accounts => Set<Account>();
    public DbSet<JournalEntry> JournalEntries => Set<JournalEntry>();
    public DbSet<JournalLine> JournalLines => Set<JournalLine>();
    public DbSet<IssuedToken> IssuedTokens => Set<IssuedToken>();
    public DbSet<LoginLog> LoginLogs => Set<LoginLog>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Core Accounting entities in a single container to allow TransactionalBatches across them
        modelBuilder.Entity<Account>()
            .ToContainer("Accounting")
            .HasPartitionKey(a => a.TenantId);

        modelBuilder.Entity<JournalEntry>()
            .ToContainer("Accounting")
            .HasPartitionKey(j => j.TenantId);

        modelBuilder.Entity<JournalLine>()
            .ToContainer("Accounting")
            .HasPartitionKey(jl => jl.TenantId);

        // Auth entities
        modelBuilder.Entity<IssuedToken>()
            .ToContainer("Auth")
            .HasPartitionKey(t => t.TenantId);

        modelBuilder.Entity<LoginLog>()
            .ToContainer("Auth")
            .HasPartitionKey(l => l.TenantId);
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var entries = ChangeTracker.Entries<BaseEntity>();
        var now = DateTimeOffset.UtcNow;
        
        foreach (var entry in entries)
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.CreatedAt = now;
                entry.Entity.UpdatedAt = now;
                if (entry.Entity.Id == Guid.Empty)
                    entry.Entity.Id = Guid.NewGuid();
            }
            else if (entry.State == EntityState.Modified)
            {
                entry.Entity.UpdatedAt = now;
            }
        }

        return base.SaveChangesAsync(cancellationToken);
    }
}

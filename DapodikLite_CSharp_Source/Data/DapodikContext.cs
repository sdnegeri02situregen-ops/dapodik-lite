using Microsoft.EntityFrameworkCore;
using DapodikLite.Models;
using System.Configuration;

namespace DapodikLite.Data
{
    public class DapodikContext : DbContext
    {
        public DbSet<Student> Students { get; set; }
        public DbSet<Rombel> Rombels { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                // Ambil Connection String Dapodik dari setting/konfigurasi lokal
                // Default port Postgres dapodik adalah 5432, db name dapodik
                string connectionString = "Host=localhost;Port=5432;Database=dapodik;Username=postgres;Password=password_dapodik;";
                optionsBuilder.UseNpgsql(connectionString);
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Konfigurasi tambahan relasi dan schema Dapodik
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Rombel)
                .WithMany(r => r.Students)
                .HasForeignKey(s => s.RombelId);
        }
    }
}

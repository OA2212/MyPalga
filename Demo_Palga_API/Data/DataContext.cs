using Demo_Palga_API.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using System.Threading.Tasks;

namespace Demo_Palga_API.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options) { }
        public virtual DbSet<User> Users { get; set; }
        public virtual DbSet<Palga> Palgas { get; set; }
        public virtual DbSet<Team> Teams { get; set; }
        public virtual DbSet<Soldier> Soldiers { get; set; }
        public virtual DbSet<Tash> Tashes { get; set; }
        public virtual DbSet<Tzelem> Tzelems { get; set; }
        public virtual DbSet<Practice> Practices { get; set; }
        public virtual DbSet<PracticeParticipant> PracticeParticipants { get; set; }
        public virtual DbSet<Shooting> ShootingRanges { get; set; }
        public virtual DbSet<ShootingParticipant> ShootingParticipants { get; set; }
        public virtual DbSet<MedicalReferral> MedicalReferrals { get; set; }
        public virtual DbSet<ItemsList> ItemsLists  { get; set; }
        public virtual DbSet<Item> Items { get; set; }
        public virtual DbSet<Schedule> Schedules { get; set; }
        public virtual DbSet<Day> Days { get; set; }
        public virtual DbSet<Mission> Missions { get; set; }




        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseLazyLoadingProxies();
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>()
                .HasOne(u => u.Team)
                .WithMany(t => t.Users)
                .HasForeignKey(u => u.TeamId)
                .OnDelete(DeleteBehavior.Restrict);



            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Soldier>()
                .Property(s => s.Id)
                .UseIdentityColumn()
                .Metadata.SetBeforeSaveBehavior(PropertySaveBehavior.Ignore);

            modelBuilder.Entity<Soldier>()
                .Property(s => s.Id)
                .ValueGeneratedNever();
        }
    }
}

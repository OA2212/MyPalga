namespace Demo_Palga_API.Models
{
    public class Schedule
    {
        public int Id { get; set; }
        public string? Description { get; set; }
        public virtual ICollection<Day>? Days { get; set; }
        public int PalgaId { get; set; }
        public virtual Palga? Palga { get; set; }
    }
}

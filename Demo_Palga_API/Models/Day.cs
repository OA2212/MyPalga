namespace Demo_Palga_API.Models
{
    public class Day
    {
        public int Id { get; set; }
        public DateTime Date { get; set; }
        public virtual ICollection<Mission>? Missions { get; set; }
    }
}

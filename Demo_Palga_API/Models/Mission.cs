namespace Demo_Palga_API.Models
{
    public class Mission
    {
        public int Id { get; set; }
        public DateTime? Time { get; set; }
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? InChargeOf { get; set; }
    }
}

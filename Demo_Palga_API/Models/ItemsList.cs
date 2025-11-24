namespace Demo_Palga_API.Models
{
    public class ItemsList
    {
        public int Id { get; set; }
        public string? Description { get; set; }
        public virtual ICollection<Item>? Items { get; set; }
        public int TeamId { get; set; }
        public virtual Team? Team { get; set; }
    }
}
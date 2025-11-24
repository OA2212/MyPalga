using System.ComponentModel.DataAnnotations.Schema;

namespace Demo_Palga_API.Models
{
    public class Tash
    {
        public int Id { get; set; }
        public DateTime? Date { get; set; }
        public string? Description { get; set; }
        public int? UserId { get; set; }
        public virtual User? User { get; set; }
        public int? SoldierId { get; set; }
        public virtual Soldier? Soldier { get; set; }
        public string? Status { get; set; }
    }
}

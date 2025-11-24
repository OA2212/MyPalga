using System.ComponentModel.DataAnnotations;

namespace Demo_Palga_API.Models
{
    public class Tzelem
    {
        public int Id { get; set; }
        [Required]
        public string Item { get; set; }
        [Required]
        public int SerialNumber { get; set; }
        public int? UserId { get; set; }
        public virtual User? User { get; set; }
        public int? SoldierId { get; set; }
        public virtual Soldier? Soldier { get; set; }
    }
}

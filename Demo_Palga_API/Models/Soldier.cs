using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Demo_Palga_API.Models
{
    public class Soldier
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [ForeignKey("Team")]
        public int TeamId { get; set; }
        public virtual Team? Team { get; set; }
        public string? Pakal { get; set; }
    }
}

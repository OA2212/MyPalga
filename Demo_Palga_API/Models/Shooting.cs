using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Demo_Palga_API.Models
{
    public class Shooting
    {
        public int Id { get; set; }
        [Required]
        public DateTime Date { get; set; }
        public string? Place { get; set; }
        [Required]
        public string Description { get; set; }
        public int TeamId { get; set; }
        public virtual Team? Team { get; set; }
        public virtual ICollection<ShootingParticipant>? Participants { get; set; }
    }
}

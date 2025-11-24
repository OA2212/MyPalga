using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Demo_Palga_API.Models
{
    public class Team
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string TeamName { get; set; }
        [ForeignKey("Palga")]
        public int PalgaId { get; set; }
        public virtual ICollection<Soldier>? Soldiers { get; set; }
        public virtual ICollection<User>? Users { get; set; }
    }
}

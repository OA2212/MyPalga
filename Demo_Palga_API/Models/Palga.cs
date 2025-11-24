using System.ComponentModel.DataAnnotations;

namespace Demo_Palga_API.Models
{
    public class Palga
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string PalgaName { get; set; }
        public virtual ICollection<Team>? Teams { get; set; }
    }
}

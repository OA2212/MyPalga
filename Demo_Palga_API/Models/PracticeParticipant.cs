using System.ComponentModel.DataAnnotations.Schema;

namespace Demo_Palga_API.Models
{
    public class PracticeParticipant
    {
        public int Id { get; set; }
        public int? userId { get; set; }
        public virtual User? User { get; set; }
        public int? soldierId { get; set; }
        public virtual Soldier? Soldier { get; set; }
        [ForeignKey("Practice")]
        public int? Practice { get; set; }
    }
}

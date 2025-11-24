using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Demo_Palga_API.Data;
using Demo_Palga_API.Models;

namespace Demo_Palga_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PracticeParticipantsController : ControllerBase
    {
        private readonly DataContext _context;

        public PracticeParticipantsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/PracticeParticipants
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PracticeParticipant>>> GetPracticeParticipants()
        {
          if (_context.PracticeParticipants == null)
          {
              return NotFound();
          }
            return await _context.PracticeParticipants.ToListAsync();
        }

        // GET: api/PracticeParticipants/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PracticeParticipant>> GetPracticeParticipant(int id)
        {
          if (_context.PracticeParticipants == null)
          {
              return NotFound();
          }
            var practiceParticipant = await _context.PracticeParticipants.FindAsync(id);

            if (practiceParticipant == null)
            {
                return NotFound();
            }

            return practiceParticipant;
        }

        // PUT: api/PracticeParticipants/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPracticeParticipant(int id, PracticeParticipant practiceParticipant)
        {
            if (id != practiceParticipant.Id)
            {
                return BadRequest();
            }

            _context.Entry(practiceParticipant).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PracticeParticipantExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/PracticeParticipants
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<PracticeParticipant>> PostPracticeParticipant(PracticeParticipant practiceParticipant)
        {
          if (_context.PracticeParticipants == null)
          {
              return Problem("Entity set 'DataContext.PracticeParticipants'  is null.");
          }
            _context.PracticeParticipants.Add(practiceParticipant);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPracticeParticipant", new { id = practiceParticipant.Id }, practiceParticipant);
        }

        // DELETE: api/PracticeParticipants/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePracticeParticipant(int id)
        {
            if (_context.PracticeParticipants == null)
            {
                return NotFound();
            }
            var practiceParticipant = await _context.PracticeParticipants.FindAsync(id);
            if (practiceParticipant == null)
            {
                return NotFound();
            }

            _context.PracticeParticipants.Remove(practiceParticipant);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PracticeParticipantExists(int id)
        {
            return (_context.PracticeParticipants?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

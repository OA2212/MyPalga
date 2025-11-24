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
    public class PracticesController : ControllerBase
    {
        private readonly DataContext _context;

        public PracticesController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Practices
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Practice>>> GetPractices()
        {
          if (_context.Practices == null)
          {
              return NotFound();
          }
            return await _context.Practices.ToListAsync();
        }

        // GET: api/Practices/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IEnumerable<Practice>>> GetFitness(int id)
        {
            if (_context.Practices == null)
            {
                return NotFound();
            }
            var fitness = await _context.Practices.Where(p => p.TeamId == id).ToListAsync();

            if (fitness == null)
            {
                return NotFound();
            }

            return fitness;
        }

        // PUT: api/Practices/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPractice(int id, Practice practice)
        {
            if (id != practice.Id)
            {
                return BadRequest();
            }

            _context.Entry(practice).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PracticeExists(id))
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

        // POST: api/Practices
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Practice>> PostPractice(Practice practice)
        {
          if (_context.Practices == null)
          {
              return Problem("Entity set 'DataContext.Practices'  is null.");
          }
            _context.Practices.Add(practice);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPractices", new { id = practice.Id }, practice);
        }

        // DELETE: api/Practices/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePractice(int id)
        {
            if (_context.Practices == null)
            {
                return NotFound();
            }
            var practice = await _context.Practices.FindAsync(id);
            if (practice == null)
            {
                return NotFound();
            }

            _context.Practices.Remove(practice);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PracticeExists(int id)
        {
            return (_context.Practices?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

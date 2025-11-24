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
    public class TzelemsController : ControllerBase
    {
        private readonly DataContext _context;

        public TzelemsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Tzelems
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tzelem>>> GetTzelems()
        {
          if (_context.Tzelems == null)
          {
              return NotFound();
          }
            return await _context.Tzelems.OrderBy(i=>i.Item).ToListAsync();
        }

        // GET: api/Tzelems/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IEnumerable<Tzelem>>> GetTzelem(int id)
        {
          if (_context.Tzelems == null)
          {
              return NotFound();
          }
            var tzelem = await _context.Tzelems.Where(i => i.User.TeamId == id || i.Soldier.TeamId==id).OrderBy(i=> i.Item).ToListAsync();

            if (tzelem == null)
            {
                return NotFound();
            }

            return tzelem;
        }

        // PUT: api/Tzelems/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTzelem(int id, Tzelem tzelem)
        {
            if (id != tzelem.Id)
            {
                return BadRequest();
            }

            _context.Entry(tzelem).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TzelemExists(id))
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

        // POST: api/Tzelems
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Tzelem>> PostTzelem(Tzelem tzelem)
        {
          if (_context.Tzelems == null)
          {
              return Problem("Entity set 'DataContext.Tzelems'  is null.");
          }
            _context.Tzelems.Add(tzelem);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetTzelem", new { id = tzelem.Id }, tzelem);
        }

        // DELETE: api/Tzelems/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTzelem(int id)
        {
            if (_context.Tzelems == null)
            {
                return NotFound();
            }
            var tzelem = await _context.Tzelems.FindAsync(id);
            if (tzelem == null)
            {
                return NotFound();
            }

            _context.Tzelems.Remove(tzelem);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool TzelemExists(int id)
        {
            return (_context.Tzelems?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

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
    public class TashesController : ControllerBase
    {
        private readonly DataContext _context;

        public TashesController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Tashes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tash>>> GetTashes()
        {
          if (_context.Tashes == null)
          {
              return NotFound();
          }
            return await _context.Tashes.ToListAsync();
        }

        // GET: api/Tashes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IEnumerable<Tash>>> GetTash(int id)
        {
          if (_context.Tashes == null)
          {
              return NotFound();
          }
            var tash = await _context.Tashes.Where(x => x.Soldier.TeamId == id).ToListAsync();

            if (tash == null)
            {
                return NotFound();
            }

            return tash;
        }

        // PUT: api/Tashes/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTash(int id, Tash tash)
        {
            if (id != tash.Id)
            {
                return BadRequest();
            }

            _context.Entry(tash).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TashExists(id))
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

        // POST: api/Tashes
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Tash>> PostTash(Tash tash)
        {
          if (_context.Tashes == null)
          {
              return Problem("Entity set 'DataContext.Tashes'  is null.");
          }
            _context.Tashes.Add(tash);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetTash", new { id = tash.Id }, tash);
        }

        // DELETE: api/Tashes/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTash(int id)
        {
            if (_context.Tashes == null)
            {
                return NotFound();
            }
            var tash = await _context.Tashes.FindAsync(id);
            if (tash == null)
            {
                return NotFound();
            }

            _context.Tashes.Remove(tash);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool TashExists(int id)
        {
            return (_context.Tashes?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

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
    public class ShootingsController : ControllerBase
    {
        private readonly DataContext _context;

        public ShootingsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Shootings
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Shooting>>> GetShootingRanges()
        {
          if (_context.ShootingRanges == null)
          {
              return NotFound();
          }
            return await _context.ShootingRanges.ToListAsync();
        }

        // GET: api/Shootings/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IEnumerable<Shooting>>> GetShooting(int id)
        {
          if (_context.ShootingRanges == null)
          {
              return NotFound();
          }
            var shooting = await _context.ShootingRanges.Where(x=>x.TeamId==id).ToListAsync();

            if (shooting == null)
            {
                return NotFound();
            }

            return shooting;
        }

        // PUT: api/Shootings/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutShooting(int id, Shooting shooting)
        {
            if (id != shooting.Id)
            {
                return BadRequest();
            }

            _context.Entry(shooting).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ShootingExists(id))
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

        // POST: api/Shootings
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Shooting>> PostShooting(Shooting shooting)
        {
          if (_context.ShootingRanges == null)
          {
              return Problem("Entity set 'DataContext.ShootingRanges'  is null.");
          }
            _context.ShootingRanges.Add(shooting);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetShootingRanges", new { id = shooting.Id }, shooting);
        }

        // DELETE: api/Shootings/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteShooting(int id)
        {
            if (_context.ShootingRanges == null)
            {
                return NotFound();
            }
            var shooting = await _context.ShootingRanges.FindAsync(id);
            if (shooting == null)
            {
                return NotFound();
            }

            _context.ShootingRanges.Remove(shooting);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ShootingExists(int id)
        {
            return (_context.ShootingRanges?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

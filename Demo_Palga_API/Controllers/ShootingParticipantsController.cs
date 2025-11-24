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
    public class ShootingParticipantsController : ControllerBase
    {
        private readonly DataContext _context;

        public ShootingParticipantsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/ShootingParticipants
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ShootingParticipant>>> GetShootingParticipants()
        {
          if (_context.ShootingParticipants == null)
          {
              return NotFound();
          }
            return await _context.ShootingParticipants.ToListAsync();
        }

        // GET: api/ShootingParticipants/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ShootingParticipant>> GetShootingParticipant(int id)
        {
          if (_context.ShootingParticipants == null)
          {
              return NotFound();
          }
            var shootingParticipant = await _context.ShootingParticipants.FindAsync(id);

            if (shootingParticipant == null)
            {
                return NotFound();
            }

            return shootingParticipant;
        }

        // PUT: api/ShootingParticipants/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutShootingParticipant(int id, ShootingParticipant shootingParticipant)
        {
            if (id != shootingParticipant.Id)
            {
                return BadRequest();
            }

            _context.Entry(shootingParticipant).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ShootingParticipantExists(id))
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

        // POST: api/ShootingParticipants
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<ShootingParticipant>> PostShootingParticipant(ShootingParticipant shootingParticipant)
        {
          if (_context.ShootingParticipants == null)
          {
              return Problem("Entity set 'DataContext.ShootingParticipants'  is null.");
          }
            _context.ShootingParticipants.Add(shootingParticipant);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetShootingParticipant", new { id = shootingParticipant.Id }, shootingParticipant);
        }

        // DELETE: api/ShootingParticipants/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteShootingParticipant(int id)
        {
            if (_context.ShootingParticipants == null)
            {
                return NotFound();
            }
            var shootingParticipant = await _context.ShootingParticipants.FindAsync(id);
            if (shootingParticipant == null)
            {
                return NotFound();
            }

            _context.ShootingParticipants.Remove(shootingParticipant);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ShootingParticipantExists(int id)
        {
            return (_context.ShootingParticipants?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

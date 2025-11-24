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
    public class PalgasController : ControllerBase
    {
        private readonly DataContext _context;

        public PalgasController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Palgas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Palga>>> GetPalgas()
        {
          if (_context.Palgas == null)
          {
              return NotFound();
          }
            return await _context.Palgas.ToListAsync();
        }

        // GET: api/Palgas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Palga>> GetPalga(int id)
        {
          if (_context.Palgas == null)
          {
              return NotFound();
          }
            var palga = await _context.Palgas.FindAsync(id);

            if (palga == null)
            {
                return NotFound();
            }

            return palga;
        }

        // PUT: api/Palgas/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPalga(int id, Palga palga)
        {
            if (id != palga.Id)
            {
                return BadRequest();
            }

            _context.Entry(palga).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PalgaExists(id))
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

        // POST: api/Palgas
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Palga>> PostPalga(Palga palga)
        {
          if (_context.Palgas == null)
          {
              return Problem("Entity set 'DataContext.Palgas'  is null.");
          }
            _context.Palgas.Add(palga);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPalga", new { id = palga.Id }, palga);
        }

        // DELETE: api/Palgas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePalga(int id)
        {
            if (_context.Palgas == null)
            {
                return NotFound();
            }
            var palga = await _context.Palgas.FindAsync(id);
            if (palga == null)
            {
                return NotFound();
            }

            _context.Palgas.Remove(palga);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PalgaExists(int id)
        {
            return (_context.Palgas?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

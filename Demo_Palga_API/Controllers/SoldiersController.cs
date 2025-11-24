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
    public class SoldiersController : ControllerBase
    {
        private readonly DataContext _context;

        public SoldiersController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Soldiers
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Soldier>>> GetSoldiers()
        {
          if (_context.Soldiers == null)
          {
              return NotFound();
          }
            return await _context.Soldiers.ToListAsync();
        }

        // GET: api/Soldiers/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Soldier>> GetSoldier(int id)
        {
          if (_context.Soldiers == null)
          {
              return NotFound();
          }
            var soldier = await _context.Soldiers.FindAsync(id);

            if (soldier == null)
            {
                return NotFound();
            }

            return soldier;
        }

        // PUT: api/Soldiers/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSoldier(int id, Soldier soldier)
        {
            if (id != soldier.Id)
            {
                return BadRequest();
            }

            _context.Entry(soldier).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SoldierExists(id))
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

        // POST: api/Soldiers
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Soldier>> PostSoldier(Soldier soldier)
        {
          if (_context.Soldiers == null)
          {
              return Problem("Entity set 'DataContext.Soldiers'  is null.");
          }
            _context.Soldiers.Add(soldier);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSoldier", new { id = soldier.Id }, soldier);
        }

        // DELETE: api/Soldiers/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSoldier(int id)
        {
            if (_context.Soldiers == null)
            {
                return NotFound();
            }
            var soldier = await _context.Soldiers.FindAsync(id);
            if (soldier == null)
            {
                return NotFound();
            }

            _context.Soldiers.Remove(soldier);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool SoldierExists(int id)
        {
            return (_context.Soldiers?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

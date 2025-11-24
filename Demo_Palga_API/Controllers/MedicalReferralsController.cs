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
    public class MedicalReferralsController : ControllerBase
    {
        private readonly DataContext _context;

        public MedicalReferralsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/MedicalReferrals
        [HttpGet]
        public async Task<ActionResult<IEnumerable<MedicalReferral>>> GetMedicalReferrals()
        {
          if (_context.MedicalReferrals == null)
          {
              return NotFound();
          }
            return await _context.MedicalReferrals.ToListAsync();
        }

        // GET: api/MedicalReferrals/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IEnumerable<MedicalReferral>>> GetMedicalReferral(int id)
        {
          if (_context.MedicalReferrals == null)
          {
              return NotFound();
          }
            var medicalReferral = await _context.MedicalReferrals.Where(x=>x.User.TeamId==id||x.Soldier.TeamId==id).ToListAsync();

            if (medicalReferral == null)
            {
                return NotFound();
            }

            return medicalReferral;
        }

        // PUT: api/MedicalReferrals/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutMedicalReferral(int id, MedicalReferral medicalReferral)
        {
            if (id != medicalReferral.Id)
            {
                return BadRequest();
            }

            _context.Entry(medicalReferral).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MedicalReferralExists(id))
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

        // POST: api/MedicalReferrals
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<MedicalReferral>> PostMedicalReferral(MedicalReferral medicalReferral)
        {
          if (_context.MedicalReferrals == null)
          {
              return Problem("Entity set 'DataContext.MedicalReferrals'  is null.");
          }
            _context.MedicalReferrals.Add(medicalReferral);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetMedicalReferral", new { id = medicalReferral.Id }, medicalReferral);
        }

        // DELETE: api/MedicalReferrals/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMedicalReferral(int id)
        {
            if (_context.MedicalReferrals == null)
            {
                return NotFound();
            }
            var medicalReferral = await _context.MedicalReferrals.FindAsync(id);
            if (medicalReferral == null)
            {
                return NotFound();
            }

            _context.MedicalReferrals.Remove(medicalReferral);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool MedicalReferralExists(int id)
        {
            return (_context.MedicalReferrals?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

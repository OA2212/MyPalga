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
    public class ItemsListsController : ControllerBase
    {
        private readonly DataContext _context;

        public ItemsListsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/ItemsLists
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ItemsList>>> GetItemsLists()
        {
            if (_context.ItemsLists == null)
            {
                return NotFound();
            }
            return await _context.ItemsLists.ToListAsync();
        }

        // GET: api/ItemsLists/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IEnumerable<ItemsList>>> GetItemsList(int id)
        {
            if (_context.ItemsLists == null)
            {
                return NotFound();
            }
            var itemsList = await _context.ItemsLists.Where(x => x.TeamId == id).ToListAsync();

            if (itemsList == null)
            {
                return NotFound();
            }

            return itemsList;
        }

        // PUT: api/ItemsLists/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutItemsList(int id, ItemsList itemsList)
        {
            if (id != itemsList.Id)
            {
                return BadRequest();
            }

            _context.Entry(itemsList).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ItemsListExists(id))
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

        // POST: api/ItemsLists
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<ItemsList>> PostItemsList(ItemsList itemsList)
        {
            if (_context.ItemsLists == null)
            {
                return Problem("Entity set 'DataContext.ItemsLists'  is null.");
            }
            _context.ItemsLists.Add(itemsList);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetItemsList", new { id = itemsList.Id }, itemsList);
        }

        // DELETE: api/ItemsLists/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteItemsList(int id)
        {
            if (_context.ItemsLists == null)
            {
                return NotFound();
            }
            var itemsList = await _context.ItemsLists.FindAsync(id);
            if (itemsList == null)
            {
                return NotFound();
            }

            _context.ItemsLists.Remove(itemsList);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ItemsListExists(int id)
        {
            return (_context.ItemsLists?.Any(e => e.Id == id)).GetValueOrDefault();
        }
    }
}

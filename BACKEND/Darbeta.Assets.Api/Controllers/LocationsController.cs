using Darbeta.Assets.Api.Data;
using Darbeta.Assets.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Darbeta.Assets.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LocationsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public LocationsController(AppDbContext db) { _db = db; }

        [HttpGet] public async Task<IEnumerable<Location>> GetAll() => await _db.Locations.AsNoTracking().ToListAsync();
        [HttpGet("{id}")] public async Task<ActionResult<Location>> Get(int id) => await _db.Locations.FindAsync(id) is Location l ? l : NotFound();
        [HttpPost] public async Task<ActionResult<Location>> Create(Location l) { _db.Locations.Add(l); await _db.SaveChangesAsync(); return CreatedAtAction(nameof(Get), new { id = l.Id }, l); }
        [HttpPut("{id}")] public async Task<IActionResult> Update(int id, Location l) { if (id != l.Id) return BadRequest(); _db.Entry(l).State = Microsoft.EntityFrameworkCore.EntityState.Modified; await _db.SaveChangesAsync(); return NoContent(); }
        [HttpDelete("{id}")] public async Task<IActionResult> Delete(int id) { var l = await _db.Locations.FindAsync(id); if (l == null) return NotFound(); _db.Locations.Remove(l); await _db.SaveChangesAsync(); return NoContent(); }
    }
}
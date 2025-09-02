using Darbeta.Assets.Api.Data;
using Darbeta.Assets.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Darbeta.Assets.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public CategoriesController(AppDbContext db) { _db = db; }

        [HttpGet] public async Task<IEnumerable<Category>> GetAll() => await _db.Categories.AsNoTracking().ToListAsync();
        [HttpGet("{id}")] public async Task<ActionResult<Category>> Get(int id) => await _db.Categories.FindAsync(id) is Category c ? c : NotFound();
        [HttpPost] public async Task<ActionResult<Category>> Create(Category c) { _db.Categories.Add(c); await _db.SaveChangesAsync(); return CreatedAtAction(nameof(Get), new { id = c.Id }, c); }
        [HttpPut("{id}")] public async Task<IActionResult> Update(int id, Category c) { if (id != c.Id) return BadRequest(); _db.Entry(c).State = Microsoft.EntityFrameworkCore.EntityState.Modified; await _db.SaveChangesAsync(); return NoContent(); }
        [HttpDelete("{id}")] public async Task<IActionResult> Delete(int id) { var c = await _db.Categories.FindAsync(id); if (c == null) return NotFound(); _db.Categories.Remove(c); await _db.SaveChangesAsync(); return NoContent(); }
    }
}
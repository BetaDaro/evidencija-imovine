using Darbeta.Assets.Api.Data;
using Darbeta.Assets.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Darbeta.Assets.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public EmployeesController(AppDbContext db) { _db = db; }

        [HttpGet] public async Task<IEnumerable<Employee>> GetAll() => await _db.Employees.AsNoTracking().ToListAsync();
        [HttpGet("{id}")] public async Task<ActionResult<Employee>> Get(int id) => await _db.Employees.FindAsync(id) is Employee e ? e : NotFound();
        [HttpPost] public async Task<ActionResult<Employee>> Create(Employee e) { _db.Employees.Add(e); await _db.SaveChangesAsync(); return CreatedAtAction(nameof(Get), new { id = e.Id }, e); }
        [HttpPut("{id}")] public async Task<IActionResult> Update(int id, Employee e) { if (id != e.Id) return BadRequest(); _db.Entry(e).State = Microsoft.EntityFrameworkCore.EntityState.Modified; await _db.SaveChangesAsync(); return NoContent(); }
        [HttpDelete("{id}")] public async Task<IActionResult> Delete(int id) { var e = await _db.Employees.FindAsync(id); if (e == null) return NotFound(); _db.Employees.Remove(e); await _db.SaveChangesAsync(); return NoContent(); }
    }
}
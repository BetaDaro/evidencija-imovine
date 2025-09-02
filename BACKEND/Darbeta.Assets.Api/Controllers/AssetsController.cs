using Darbeta.Assets.Api.Data;
using Darbeta.Assets.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Darbeta.Assets.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class AssetsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public AssetsController(AppDbContext db) { _db = db; }

        // GET /api/assets
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Asset>>> GetAll()
        {
            try
            {
                var list = await _db.Assets.AsNoTracking().ToListAsync();
                return Ok(list);
            }
            catch (Exception ex)
            {
                return Problem(
                    detail: ex.ToString(),
                    title: "Greška pri čitanju /api/assets",
                    statusCode: StatusCodes.Status500InternalServerError);
            }
        }

        // GET /api/assets/{id}
        [HttpGet("{id:int}")]
        public async Task<ActionResult<Asset>> Get(int id)
        {
            var a = await _db.Assets.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
            return a is null ? NotFound() : Ok(a);
        }

        // POST /api/assets
        [HttpPost]
        public async Task<ActionResult<Asset>> Create([FromBody] Asset asset)
        {
            try
            {
                if (!ModelState.IsValid) return ValidationProblem(ModelState);
                if (string.IsNullOrWhiteSpace(asset.Name))
                    return BadRequest("Naziv je obavezan.");
                if (asset.Value < 0)
                    return BadRequest("Iznos ne može biti negativan.");

                // Obavezna FK
                if (!await _db.Categories.AnyAsync(c => c.Id == asset.CategoryId))
                    return BadRequest($"Nepostojeća kategorija (CategoryId={asset.CategoryId}).");

                // Opcionalne FK – validiraj samo ako su poslane
                if (asset.LocationId.HasValue &&
                    !await _db.Locations.AnyAsync(l => l.Id == asset.LocationId.Value))
                    return BadRequest($"Nepostojeća lokacija (LocationId={asset.LocationId}).");

                if (asset.EmployeeId.HasValue &&
                    !await _db.Employees.AnyAsync(e => e.Id == asset.EmployeeId.Value))
                    return BadRequest($"Nepostojeći zaposlenik (EmployeeId={asset.EmployeeId}).");

                _db.Assets.Add(asset);
                await _db.SaveChangesAsync();

                return CreatedAtAction(nameof(Get), new { id = asset.Id }, asset);
            }
            catch (DbUpdateException dbex)
            {
                // tipično: FK kršenje, tip kolone itd.
                return Problem(
                    title: "Greška pri spremanju imovine (DB).",
                    detail: dbex.ToString(),
                    statusCode: StatusCodes.Status500InternalServerError);
            }
            catch (Exception ex)
            {
                return Problem(
                    title: "Greška pri spremanju imovine.",
                    detail: ex.ToString(),
                    statusCode: StatusCodes.Status500InternalServerError);
            }
        }

        // PUT /api/assets/{id}
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Asset asset)
        {
            try
            {
                if (id != asset.Id) return BadRequest("Id u ruti i tijelu se ne podudaraju.");
                var exists = await _db.Assets.AnyAsync(x => x.Id == id);
                if (!exists) return NotFound();

                if (!await _db.Categories.AnyAsync(c => c.Id == asset.CategoryId))
                    return BadRequest($"Nepostojeća kategorija (CategoryId={asset.CategoryId}).");

                if (asset.LocationId.HasValue &&
                    !await _db.Locations.AnyAsync(l => l.Id == asset.LocationId.Value))
                    return BadRequest($"Nepostojeća lokacija (LocationId={asset.LocationId}).");

                if (asset.EmployeeId.HasValue &&
                    !await _db.Employees.AnyAsync(e => e.Id == asset.EmployeeId.Value))
                    return BadRequest($"Nepostojeći zaposlenik (EmployeeId={asset.EmployeeId}).");

                _db.Entry(asset).State = EntityState.Modified;
                await _db.SaveChangesAsync();
                return NoContent();
            }
            catch (DbUpdateException dbex)
            {
                return Problem(
                    title: "Greška pri izmjeni imovine (DB).",
                    detail: dbex.ToString(),
                    statusCode: StatusCodes.Status500InternalServerError);
            }
            catch (Exception ex)
            {
                return Problem(
                    title: "Greška pri izmjeni imovine.",
                    detail: ex.ToString(),
                    statusCode: StatusCodes.Status500InternalServerError);
            }
        }

        // DELETE /api/assets/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var a = await _db.Assets.FindAsync(id);
            if (a is null) return NotFound();

            _db.Assets.Remove(a);
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpGet("ping")]  public IActionResult Ping() => Ok("ok");
        [HttpGet("count")] public async Task<ActionResult<int>> Count() => await _db.Assets.CountAsync();
    }
}

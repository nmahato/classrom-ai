using ClassroomApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClassroomApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClassroomController : ControllerBase
{
    private readonly ClassroomContext _context;

    public ClassroomController(ClassroomContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<SchoolClass>>> Get()
    {
        return await _context.SchoolClasses.OrderBy(c => c.Id).ToListAsync();
    }

    [HttpPost]
    public async Task<ActionResult<SchoolClass>> Post(SchoolClass schoolClass)
    {
        _context.SchoolClasses.Add(schoolClass);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = schoolClass.Id }, schoolClass);
    }
}

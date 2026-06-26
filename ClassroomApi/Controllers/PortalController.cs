using ClassroomApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClassroomApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PortalController : ControllerBase
{
    private readonly ClassroomContext _context;

    public PortalController(ClassroomContext context)
    {
        _context = context;
    }

    [HttpGet("classes")]
    public async Task<ActionResult<IEnumerable<SchoolClass>>> GetClasses() => await _context.SchoolClasses.ToListAsync();

    [HttpGet("subjects")]
    public async Task<ActionResult<IEnumerable<Subject>>> GetSubjects() => await _context.Subjects.ToListAsync();

    [HttpGet("modules")]
    public async Task<ActionResult<IEnumerable<Module>>> GetModules() => await _context.Modules.ToListAsync();

    [HttpGet("tests")]
    public async Task<ActionResult<IEnumerable<Test>>> GetTests() => await _context.Tests.ToListAsync();

    [HttpGet("questions")]
    public async Task<ActionResult<IEnumerable<Question>>> GetQuestions() => await _context.Questions.ToListAsync();

    [HttpGet("assignments/{userId}")]
    public async Task<ActionResult<IEnumerable<Assignment>>> GetAssignments(int userId) =>
        await _context.Assignments.Where(a => a.AssignedToUserId == userId).ToListAsync();

    [HttpGet("users")]
    public async Task<ActionResult<IEnumerable<User>>> GetUsers() => await _context.Users.ToListAsync();
}

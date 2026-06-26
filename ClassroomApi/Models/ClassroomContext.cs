using System.Text.Json;
using Microsoft.EntityFrameworkCore;

namespace ClassroomApi.Models;

public class ClassroomContext : DbContext
{
    public ClassroomContext(DbContextOptions<ClassroomContext> options) : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();
    public DbSet<Role> Roles => Set<Role>();
    public DbSet<UserRole> UserRoles => Set<UserRole>();
    public DbSet<SchoolClass> SchoolClasses => Set<SchoolClass>();
    public DbSet<Subject> Subjects => Set<Subject>();
    public DbSet<Module> Modules => Set<Module>();
    public DbSet<Question> Questions => Set<Question>();
    public DbSet<Test> Tests => Set<Test>();
    public DbSet<Assignment> Assignments => Set<Assignment>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<UserRole>()
            .HasOne(ur => ur.User)
            .WithMany(u => u.UserRoles)
            .HasForeignKey(ur => ur.UserId);

        modelBuilder.Entity<UserRole>()
            .HasOne(ur => ur.Role)
            .WithMany(r => r.UserRoles)
            .HasForeignKey(ur => ur.RoleId);

        modelBuilder.Entity<Module>()
            .HasOne(m => m.Subject)
            .WithMany(s => s.Modules)
            .HasForeignKey(m => m.SubjectId);

        modelBuilder.Entity<Question>()
            .HasOne(q => q.Module)
            .WithMany(m => m.Questions)
            .HasForeignKey(q => q.ModuleId);

        modelBuilder.Entity<Test>()
            .HasOne(t => t.Class)
            .WithMany(c => c.Tests)
            .HasForeignKey(t => t.ClassId);

        modelBuilder.Entity<Assignment>()
            .HasOne(a => a.Class)
            .WithMany(c => c.Assignments)
            .HasForeignKey(a => a.ClassId);

        var roles = new[]
        {
            new Role { Id = 1, Name = "Admin" },
            new Role { Id = 2, Name = "Teacher" },
            new Role { Id = 3, Name = "Student" },
            new Role { Id = 4, Name = "Parent" }
        };

        var users = new[]
        {
            new User { Id = 1, Username = "admin", Password = "admin123", FullName = "Alicia Admin", Email = "admin@portal.local" },
            new User { Id = 2, Username = "teacher", Password = "teacher123", FullName = "Ben Teacher", Email = "teacher@portal.local" },
            new User { Id = 3, Username = "student", Password = "student123", FullName = "Cara Student", Email = "student@portal.local" },
            new User { Id = 4, Username = "parent", Password = "parent123", FullName = "Dina Parent", Email = "parent@portal.local" }
        };

        var userRoles = new[]
        {
            new UserRole { Id = 1, UserId = 1, RoleId = 1 },
            new UserRole { Id = 2, UserId = 1, RoleId = 2 },
            new UserRole { Id = 3, UserId = 2, RoleId = 2 },
            new UserRole { Id = 4, UserId = 3, RoleId = 3 },
            new UserRole { Id = 5, UserId = 4, RoleId = 4 }
        };

        var schoolClasses = new[]
        {
            new SchoolClass { Id = 1, Name = "Grade 6", Section = "A", TeacherId = 2 },
            new SchoolClass { Id = 2, Name = "Grade 7", Section = "B", TeacherId = 2 }
        };

        var subjects = new[]
        {
            new Subject { Id = 1, Name = "Mathematics", Description = "Core number and algebra topics" },
            new Subject { Id = 2, Name = "Science", Description = "Physics and life science" }
        };

        var modules = new[]
        {
            new Module { Id = 1, Name = "Algebra Basics", SubjectId = 1, Description = "Introduction to expressions and equations" },
            new Module { Id = 2, Name = "Cells and Organisms", SubjectId = 2, Description = "Understanding cells and their functions" }
        };

        var tests = new[]
        {
            new Test { Id = 1, Title = "Algebra Diagnostic", Description = "Starter quiz for algebra", ClassId = 1, SubjectId = 1, ModuleId = 1, CreatedByUserId = 2, DueDate = DateTime.UtcNow.AddDays(7), Status = "Published", QuestionIdsCsv = "1,2,3" },
            new Test { Id = 2, Title = "Science Review", Description = "Module review", ClassId = 2, SubjectId = 2, ModuleId = 2, CreatedByUserId = 2, DueDate = DateTime.UtcNow.AddDays(10), Status = "Draft", QuestionIdsCsv = "4,5" }
        };

        var assignments = new[]
        {
            new Assignment { Id = 1, Title = "Algebra Homework", Description = "Solve the first five algebra problems", ClassId = 1, SubjectId = 1, ModuleId = 1, AssignedToUserId = 3, DueDate = DateTime.UtcNow.AddDays(3), Status = "Pending" },
            new Assignment { Id = 2, Title = "Science Notes", Description = "Create a one-page summary", ClassId = 2, SubjectId = 2, ModuleId = 2, AssignedToUserId = 3, DueDate = DateTime.UtcNow.AddDays(5), Status = "Pending" }
        };

        modelBuilder.Entity<Role>().HasData(roles);
        modelBuilder.Entity<User>().HasData(users);
        modelBuilder.Entity<UserRole>().HasData(userRoles);
        modelBuilder.Entity<SchoolClass>().HasData(schoolClasses);
        modelBuilder.Entity<Subject>().HasData(subjects);
        modelBuilder.Entity<Module>().HasData(modules);
        modelBuilder.Entity<Test>().HasData(tests);
        modelBuilder.Entity<Assignment>().HasData(assignments);

        for (var i = 1; i <= 100; i++)
        {
            var questionType = i % 2 == 0 ? "Single" : "Multiple";
            var options = new[]
            {
                $"Option A {i}",
                $"Option B {i}",
                $"Option C {i}",
                $"Option D {i}"
            };
            var correctAnswers = questionType == "Single"
                ? new[] { options[0] }
                : new[] { options[0], options[2] };

            modelBuilder.Entity<Question>().HasData(new Question
            {
                Id = i,
                Text = $"Sample question {i}: Which option best fits this classroom scenario?",
                QuestionType = questionType,
                OptionsJson = JsonSerializer.Serialize(options),
                CorrectAnswersJson = JsonSerializer.Serialize(correctAnswers),
                SubjectId = i % 2 == 0 ? 2 : 1,
                ModuleId = i % 2 == 0 ? 2 : 1,
                Difficulty = i % 3 == 0 ? "Hard" : "Medium",
                CreatedByUserId = 2
            });
        }
    }
}

public class User
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public List<UserRole> UserRoles { get; set; } = [];
}

public class Role
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public List<UserRole> UserRoles { get; set; } = [];
}

public class UserRole
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int RoleId { get; set; }
    public User? User { get; set; }
    public Role? Role { get; set; }
}

public class SchoolClass
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Section { get; set; } = string.Empty;
    public int TeacherId { get; set; }
    public List<Test> Tests { get; set; } = [];
    public List<Assignment> Assignments { get; set; } = [];
}

public class Subject
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<Module> Modules { get; set; } = [];
}

public class Module
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int SubjectId { get; set; }
    public Subject? Subject { get; set; }
    public List<Question> Questions { get; set; } = [];
}

public class Question
{
    public int Id { get; set; }
    public string Text { get; set; } = string.Empty;
    public string QuestionType { get; set; } = "Single";
    public string OptionsJson { get; set; } = "[]";
    public string CorrectAnswersJson { get; set; } = "[]";
    public int SubjectId { get; set; }
    public int ModuleId { get; set; }
    public string Difficulty { get; set; } = "Medium";
    public int CreatedByUserId { get; set; }
    public Module? Module { get; set; }
}

public class Test
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int? ClassId { get; set; }
    public int? SubjectId { get; set; }
    public int? ModuleId { get; set; }
    public int CreatedByUserId { get; set; }
    public DateTime DueDate { get; set; }
    public string Status { get; set; } = "Draft";
    public string QuestionIdsCsv { get; set; } = string.Empty;
    public SchoolClass? Class { get; set; }
}

public class Assignment
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int? ClassId { get; set; }
    public int? SubjectId { get; set; }
    public int? ModuleId { get; set; }
    public int AssignedToUserId { get; set; }
    public DateTime DueDate { get; set; }
    public string Status { get; set; } = "Pending";
    public SchoolClass? Class { get; set; }
}

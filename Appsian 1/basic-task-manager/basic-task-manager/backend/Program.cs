using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using System.ComponentModel.DataAnnotations;

var builder = WebApplication.CreateBuilder(args);

// Allow CORS for frontend dev
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();
app.UseCors();

// In-memory store
var tasks = new List<TaskItem>();

app.MapGet("/api/tasks", () => Results.Ok(tasks));

app.MapGet("/api/tasks/{id:guid}", (Guid id) =>
{
    var t = tasks.FirstOrDefault(x => x.Id == id);
    return t is null ? Results.NotFound() : Results.Ok(t);
});

app.MapPost("/api/tasks", (TaskCreateDto input) =>
{
    if (string.IsNullOrWhiteSpace(input.Description))
        return Results.BadRequest(new { error = "Description is required." });

    var task = new TaskItem
    {
        Id = Guid.NewGuid(),
        Description = input.Description.Trim(),
        IsCompleted = false,
        CreatedAt = DateTime.UtcNow
    };
    tasks.Add(task);
    return Results.Created($"/api/tasks/{task.Id}", task);
});

app.MapPut("/api/tasks/{id:guid}/toggle", (Guid id) =>
{
    var t = tasks.FirstOrDefault(x => x.Id == id);
    if (t is null) return Results.NotFound();
    t.IsCompleted = !t.IsCompleted;
    return Results.Ok(t);
});

app.MapDelete("/api/tasks/{id:guid}", (Guid id) =>
{
    var t = tasks.FirstOrDefault(x => x.Id == id);
    if (t is null) return Results.NotFound();
    tasks.Remove(t);
    return Results.NoContent();
});

// make app listen on http://localhost:5000 for simplicity
app.Urls.Clear();
app.Urls.Add("http://localhost:5000");

app.Run();

public record TaskCreateDto([Required] string Description);

public class TaskItem
{
    public Guid Id { get; set; }
    public string Description { get; set; } = null!;
    public bool IsCompleted { get; set; }
    public DateTime CreatedAt { get; set; }
}
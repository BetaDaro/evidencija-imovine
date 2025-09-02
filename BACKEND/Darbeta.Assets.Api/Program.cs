using Darbeta.Assets.Api.Data;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// DB
builder.Services.AddDbContext<AppDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Controllers + JSON
builder.Services.AddControllers()
    .AddJsonOptions(o =>
    {
        // Sigurna serializacija za SPA (izbjegava cikle/reference)
        o.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
        o.JsonSerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull;
    });

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS (po potrebi)
builder.Services.AddCors(p => p.AddPolicy("AllowAll",
    b => b.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

app.UseCors("AllowAll");

// Swagger
app.UseSwagger();
app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "Evidencija Imovine API v1"));

// SPA statika
app.UseDefaultFiles();
app.UseStaticFiles();

// API rute
app.MapControllers();

// SPA fallback
app.MapFallbackToFile("index.html");

app.Run();

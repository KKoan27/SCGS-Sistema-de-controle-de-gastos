using Microsoft.EntityFrameworkCore;
using Pessoas;
using Categorias;
using Transacoes;
using System.Text.Json.Serialization;
var builder = WebApplication.CreateBuilder(args);

// --- 1. CONFIGURAÇÃO DO BANCO (MySQL) ---
// Certifique-se de ter a ConnectionString no appsettings.json ou coloque aqui direto para teste
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors();
builder.Services.Configure<Microsoft.AspNetCore.Http.Json.JsonOptions>(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

var app = builder.Build();
app.UseCors(builder => builder
    .AllowAnyHeader()
    .AllowAnyMethod()
    .AllowAnyOrigin());

// Cria o banco de dados e tabelas automaticamente se não existirem
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// --- ENDPOINTS: PESSOAS ---

// Listar Pessoas
app.MapGet("/pessoas", async (AppDbContext db) =>
    await db.Pessoas.ToListAsync());

// Criar Pessoa
app.MapPost("/pessoas", async (Pessoa pessoa, AppDbContext db) =>
{
    //Validação de idade positiva
    if (pessoa.Idade <= 0) return Results.BadRequest("Idade deve ser positiva.");

    db.Pessoas.Add(pessoa);
    await db.SaveChangesAsync();
    return Results.Created($"/pessoas/{pessoa.Id}", pessoa);
});

// Deletar Pessoa (Apaga transações em cascata configurado no DbContext)
app.MapDelete("/pessoas/{id}", async (int id, AppDbContext db) =>
{
    var pessoa = await db.Pessoas.FindAsync(id);
    if (pessoa is null) return Results.NotFound();

    db.Pessoas.Remove(pessoa);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// --- ENDPOINTS: CATEGORIAS ---

// Listar Categorias
app.MapGet("/categorias", async (AppDbContext db) => { return await db.Categorias.ToListAsync(); });


// Criar Categoria
app.MapPost("/categorias", async (Categoria categoria, AppDbContext db) =>
{
    db.Categorias.Add(categoria);
    await db.SaveChangesAsync();
    return Results.Created($"/categorias/{categoria.Id}", categoria);
});

// --- ENDPOINTS: TRANSAÇÕES (Com Regras de Negócio) ---

// Listar Transações
app.MapGet("/transacoes", async (AppDbContext db) =>
    await db.Transacoes
        .Include(t => t.Pessoa)    // Inclui dados da Pessoa na resposta
        .Include(t => t.Categoria) // Inclui dados da Categoria na resposta
        .ToListAsync());

// Criar Transação
app.MapPost("/transacoes", async (Transacao transacao, AppDbContext db) =>
{
    // 1. Validar Valor
    if (transacao.Valor <= 0)
        return Results.BadRequest("O valor deve ser positivo.");

    // 2. Buscar Pessoa para validar Idade
    var pessoa = await db.Pessoas.FindAsync(transacao.PessoaId);
    if (pessoa is null)
        return Results.BadRequest("Pessoa não encontrada.");

    // REGRA: Menor de idade (< 18) apenas despesas
    if (pessoa.Idade < 18 && transacao.Tipo == TipoTransacao.Receita)
    {
        return Results.BadRequest("Menores de 18 anos só podem registrar Despesas.");
    }

    // 3. Buscar Categoria para validar Finalidade
    var categoria = await db.Categorias.FindAsync(transacao.CategoriaId);
    if (categoria is null)
        return Results.BadRequest("Categoria não encontrada.");

    // REGRA: Restringir categoria conforme finalidade
    // Se a transação é Despesa, a Categoria não pode ser Receita (pode ser Despesa ou Ambas)
    if (transacao.Tipo == TipoTransacao.Despesa && categoria.Finalidade == Finalidade.Receita)
    {
        return Results.BadRequest("Esta categoria é exclusiva para Receitas.");
    }
    // Se a transação é Receita, a Categoria não pode ser Despesa
    if (transacao.Tipo == TipoTransacao.Receita && categoria.Finalidade == Finalidade.Despesa)
    {
        return Results.BadRequest("Esta categoria é exclusiva para Despesas.");
    }

    // Salvar
    db.Transacoes.Add(transacao);
    await db.SaveChangesAsync();
    return Results.Created($"/transacoes/{transacao.Id}", transacao);
});

app.Run();
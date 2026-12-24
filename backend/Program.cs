var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var products = new Product[]
{
    new(1, "Cama Lua Serena", "Conforto", 189.90m, 10),
    new(2, "Brinquedo Luna", "Brincadeiras", 39.90m, 20),
    new(3, "Pote de Ceramica Selena", "Alimentacao", 79.90m, 15)
};

app.MapGet("/", () => "Selena & Co. - Pet Boutique");

app.MapGet("/api/health", () => new
{
    status = "ok",
    service = "Selena API"
});

app.MapGet("/api/products", () => products);

app.MapGet("/api/products/{id:int}", (int id) =>
{
    var product = products.FirstOrDefault(p => p.Id == id);

    return product is null
        ? Results.NotFound()
        : Results.Ok(product);
});

app.Run();

record Product(
    int Id,
    string Name,
    string Category,
    decimal Price,
    int Stock
);

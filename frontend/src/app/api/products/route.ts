export async function GET() {
  const apiUrl =
    process.env.SELENA_API_URL ?? "http://127.0.0.1:5080";

  try {
    const response = await fetch(`${apiUrl}/api/products`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return Response.json(
        { error: "Não foi possível consultar o catálogo." },
        { status: 502 }
      );
    }

    const products = await response.json();

    return Response.json(products);
  } catch {
    return Response.json(
      { error: "Catálogo temporariamente indisponível." },
      { status: 503 }
    );
  }
}

"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

const visuals: Record<number, {
  category: string;
  anchor: string;
  position: string;
}> = {
  1: { category: "Conforto", anchor: "conforto", position: "0%" },
  2: { category: "Brincadeiras", anchor: "brincadeiras", position: "50%" },
  3: { category: "Alimentação", anchor: "alimentacao", position: "100%" },
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/products", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Catálogo temporariamente indisponível.");
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const total = products.reduce(
    (sum, product) =>
      sum + product.price * (cart[product.id] ?? 0), 0
  );

  const count = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity, 0
  );

  function add(product: Product) {
    setCart(previous => ({
      ...previous,
      [product.id]: Math.min(
        product.stock,
        (previous[product.id] ?? 0) + 1
      ),
    }));
  }

  function remove(id: number) {
    setCart(previous => ({
      ...previous,
      [id]: Math.max(0, (previous[id] ?? 0) - 1),
    }));
  }

  return (
    <section id="colecao" aria-label="Nossa coleção">
      {loading && <p className="catalog-message">Carregando coleção...</p>}

      {error && <p className="catalog-message" role="alert">{error}</p>}

      <div className="collection">
        {products.map(product => {
          const visual = visuals[product.id];

          return (
            <article
              className="product-card"
              key={product.id}
              id={visual?.anchor}
            >
              {visual && (
                <div
                  className="category"
                  style={{
                    backgroundPosition: `${visual.position} center`,
                  }}
                >
                  <h2>{visual.category}</h2>
                </div>
              )}

              <div className="product-info">
                <h3>{product.name}</h3>
                <strong>{currency.format(product.price)}</strong>
                <p>
                  {product.stock > 0
                    ? `${product.stock} disponíveis`
                    : "Indisponível"}
                </p>

                <button
                  className="boutique-button"
                  onClick={() => add(product)}
                  disabled={(cart[product.id] ?? 0) >= product.stock}
                >
                  Adicionar à sacola
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <section id="sacola" className="shopping-bag">
        <h2>Minha sacola</h2>
        <p role="status">{count} produto(s) na sacola</p>

        {products.filter(p => cart[p.id] > 0).map(product => (
          <div className="bag-item" key={product.id}>
            <span>{product.name}</span>
            <div className="quantity-controls">
              <button
                aria-label={`Remover uma unidade de ${product.name}`}
                onClick={() => remove(product.id)}
              >−</button>
              <strong>{cart[product.id]}</strong>
              <button
                aria-label={`Adicionar uma unidade de ${product.name}`}
                onClick={() => add(product)}
                disabled={cart[product.id] >= product.stock}
              >+</button>
            </div>
          </div>
        ))}

        <div className="bag-total">
          <span>Subtotal</span>
          <strong>{currency.format(total)}</strong>
        </div>

        <p className="demo-note">
          Sacola demonstrativa. Sem pagamentos reais.
        </p>
      </section>
    </section>
  );
}

import Image from "next/image";

const categories = [
  { name: "Conforto", id: "conforto", position: "0%" },
  { name: "Brincadeiras", id: "brincadeiras", position: "50%" },
  { name: "Alimentação", id: "alimentacao", position: "100%" },
];

export default function Home() {
  return (
    <>
      <header id="topo" className="boutique-header">
        <a href="#topo" className="brand">
          <span className="lunar-mark" aria-hidden="true">
            ☽ ☾ ● ☽ ☾
          </span>
          Selena &amp; Co.
        </a>

        <nav aria-label="Navegação principal">
          <a href="#conforto">Conforto</a>
          <a href="#brincadeiras">Brincadeiras</a>
          <a href="#alimentacao">Alimentação</a>
          <a href="#adocao">Adoção</a>
          <a href="#historia">Nossa história</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-content">
            <span className="hero-moon" aria-hidden="true">☾</span>
            <h1>Carinho em<br />cada detalhe.</h1>
            <a href="#colecao" className="boutique-button">
              Explorar coleção <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section id="colecao" className="collection"
          aria-label="Nossas categorias">
          {categories.map(category => (
            <article
              id={category.id}
              key={category.id}
              className="category"
              style={{
                backgroundPosition: `${category.position} center`
              }}
            >
              <h2>{category.name}</h2>
            </article>
          ))}
        </section>

        <section id="adocao" className="adoption">
          <span aria-hidden="true">☾</span>
          <div>
            <h2>Adoção responsável</h2>
            <p>Um lar, cuidado e carinho para toda a vida.</p>
          </div>
        </section>

        <section id="historia" className="story">
          <div className="story-image">
            <Image
              src="/images/selena.png"
              alt="Selena, a gata de olhos azuis que inspirou a boutique"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="story-content">
            <span className="hero-moon" aria-hidden="true">☾</span>
            <h2>Conheça Selena.</h2>
            <p>
              A inspiração por trás de cada detalhe.
              Uma pequena companhia que nos ensina,
              todos os dias, o verdadeiro significado
              do carinho.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <strong>Selena &amp; Co.</strong>
        <p>Pet Boutique · Projeto demonstrativo</p>
      </footer>

      <a href="#topo" className="cat-top"
         aria-label="Voltar ao topo"
         title="Voltar ao topo">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path
            className="cat-tail"
            d="M 53 85 C 87 95, 98 65, 87 49"
            fill="none"
            stroke="#171717"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 32 46
               C 29 56, 19 68, 21 80
               Q 22 91, 43 91
               Q 65 91, 66 80
               C 68 68, 56 54, 54 46 Z"
            fill="#171717"
          />
          <path
            d="M 25 29 L 25 12 L 38 23
               Q 43 20, 49 23
               L 62 12 L 62 29
               Q 68 48, 43 51
               Q 19 48, 25 29 Z"
            fill="#171717"
          />
        </svg>
        <small>Topo</small>
      </a>
    </>
  );
}

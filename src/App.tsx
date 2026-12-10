import { CodigoNorteLogo } from './components/brand/CodigoNorteLogo';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="#inicio">
          <CodigoNorteLogo className={styles.logo} decorative />
          <div className={styles.brandText}>
            <p className={styles.overline}>Prova de conceito</p>
            <strong>Código Norte</strong>
          </div>
        </a>
        <nav aria-label="Navegação principal">
          <ul className={styles.navList}>
            <li>
              <a href="#inicio">Início</a>
            </li>
            <li>
              <a href="#fundacao">Fundação</a>
            </li>
            <li>
              <a href="#sobre">Sobre</a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="inicio" className={styles.main}>
        <section id="fundacao" className={styles.section}>
          <h1>Carreiras, stacks e salários para quem está começando em desenvolvimento.</h1>
          <p>
            Esta etapa inicial configura a fundação técnica do Código Norte com React,
            TypeScript estrito e foco em acessibilidade.
          </p>
          <p className={styles.note}>
            Escopo atual: layout semântico mínimo, identidade base, qualidade automatizada e
            documentação de execução.
          </p>
        </section>
      </main>

      <footer id="sobre" className={styles.footer}>
        <p>
          Código Norte · Fundamentos, dados e menos ruído para decidir o próximo passo.
        </p>
      </footer>
    </div>
  );
}

export default App;

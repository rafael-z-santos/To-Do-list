import { Link } from 'react-router-dom';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-wrapper">
      {/* Cartão principal no topo, seguindo o estilo da referência */}
      <header className="landing-header-card">
        <div className="landing-brand">
          <h1 className="landing-title">Lista de Tarefas</h1>
          <p className="landing-subtitle">
            Organize suas listas com mais praticidade
          </p>
        </div>

        <div className="landing-actions">
          <Link to="/login" className="btn-primary-pill">
            Fazer login
          </Link>
        </div>
      </header>

      {/* Secção de apresentação do site */}
      <main className="landing-main">
        <section className="hero-card">
          <span className="hero-badge">Simples, rápido e na nuvem</span>
          <h2 className="hero-heading">
            As tuas tarefas guardadas em segurança, sempre à mão.
          </h2>
          <p className="hero-description">
            Cria listas personalizadas, acompanha o teu dia a dia e acede à tua
            conta a partir de qualquer dispositivo com sincronização na base de
            dados.
          </p>

          <div className="hero-cta-group">
            <Link to="/cadastro" className="btn-primary-pill btn-lg">
              + Começar agora
            </Link>
            <a href="#como-funciona" className="btn-secondary-link">
              Saber mais
            </a>
          </div>
        </section>

        <section id="como-funciona" className="features-grid">
          <article className="feature-card">
            <h3>1. Cria a tua conta</h3>
            <p>
              Faz login ou regista-te para manter as tuas listas privadas e
              protegidas.
            </p>
          </article>

          <article className="feature-card">
            <h3>2. Organiza as listas</h3>
            <p>
              Adiciona tarefas, marca o que já concluíste e mantém tudo claro
              num só lugar.
            </p>
          </article>

          <article className="feature-card">
            <h3>3. Guarda na base de dados</h3>
            <p>
              Nada se perde ao atualizar a página ou trocar de sessão — tudo
              fica salvo.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
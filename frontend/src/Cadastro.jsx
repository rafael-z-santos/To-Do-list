import { Link } from "react-router-dom";
import "./Cadastro.css";

export default function Cadastro() {
  return (
    <div className="cadastro-wrapper">
      <div className="cadastro-card">
        <header className="cadastro-header">
          <h1 className="cadastro-title">Lista de Tarefas</h1>
          <p className="cadastro-subtitle">
            Crie sua conta para organizar suas listas
          </p>
        </header>

        <form className="cadastro-form">
          <div className="form-group">
            <label htmlFor="nome">Nome</label>
            <input
              type="text"
              id="nome"
              placeholder="Seu nome"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder="seuemail@exemplo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              placeholder="Crie uma senha"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmar-senha">Confirmar senha</label>
            <input
              type="password"
              id="confirmar-senha"
              placeholder="Repita sua senha"
            />
          </div>

          <button type="button" className="btn-cadastro-submit">
            Criar conta
          </button>
        </form>

        <footer className="cadastro-footer">
          <p>
            Já tem uma conta?{" "}
            <Link to="/login" className="cadastro-link">
              Fazer login
            </Link>
          </p>
          <Link to="/" className="cadastro-back-link">
            ← Voltar para a página inicial
          </Link>
        </footer>
      </div>
    </div>
  );
}
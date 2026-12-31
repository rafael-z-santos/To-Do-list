import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-card">
        <header className="login-header">
          <h1 className="login-title">Lista de Tarefas</h1>
          <p className="login-subtitle">
            Entre na sua conta para acessar suas listas
          </p>
        </header>

        <form className="login-form">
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
              placeholder="Digite sua senha"
            />
          </div>

          <button type="button" className="btn-login-submit">
            Entrar
          </button>
        </form>

        <footer className="login-footer">
          <p>
            Ainda não tem conta?{" "}
            <Link to="/cadastro" className="login-link">
              Criar conta
            </Link>
          </p>
          <Link to="/" className="login-back-link">
            ← Voltar para a página inicial
          </Link>
        </footer>
      </div>
    </div>
  );
}
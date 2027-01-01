import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cadastro.css";

export default function Cadastro() {

const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

 async function enviarCadastro(event) {
    event.preventDefault();
    setErro("");

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem");
      return;
    }

    setCarregando(true);

    try {
      const resposta = await fetch("http://localhost:3001/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email, senha })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.error || "Não foi possível cadastrar");
      }

      localStorage.setItem("token", dados.token);
      localStorage.setItem("usuario", JSON.stringify(dados.usuario));
      navigate("/app");
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }


  return (
    <div className="cadastro-wrapper">
      <div className="cadastro-card">
        <header className="cadastro-header">
          <h1 className="cadastro-title">Lista de Tarefas</h1>
          <p className="cadastro-subtitle">
            Crie sua conta para organizar suas listas
          </p>
        </header>

        <form className="cadastro-form" onSubmit={enviarCadastro}>
          <div className="form-group">
            <label htmlFor="nome">Nome</label>
            <input
              type="text"
              id="nome"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder="seuemail@exemplo.com"
               value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              placeholder="Crie uma senha"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmar-senha">Confirmar senha</label>
            <input
              type="password"
              id="confirmar-senha"
              placeholder="Repita sua senha"
              value={confirmarSenha}
              onChange={(event) => setConfirmarSenha(event.target.value)}
              required
            />
          </div>

        {erro && <p className="cadastro-error">{erro}</p>}

        <button type="submit" className="btn-login-submit" disabled={carregando}>
            {carregando ? "Cadastrando..." : "Cadastrar"}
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
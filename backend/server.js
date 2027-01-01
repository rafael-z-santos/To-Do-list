const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

// Importa os arquivos de rotas que tratam cada conjunto de endpoints.
const listaRoutes = require("./routes/listaRoutes");
const authRoutes = require("./routes/authRoutes");

// Carrega as configuracoes do arquivo .env e cria a aplicacao Express.
dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();

app.use(cors());
// Permite receber JSON no corpo das requisicoes POST.
app.use(express.json());

// Cada rota passa a responder em seu endereco base.
app.use("/listas", listaRoutes);
app.use("/auth", authRoutes);

const db = require("./db");
const PORT = process.env.PORT || 3001;

app.get("/", async (req, res) => {
try {
    const resultado = await db.query("SELECT NOW()");
    res.json({ ok: true, resultado: resultado.rows });
} catch (erro) {
    console.error(erro);
    res.status(500).json({
        erro: erro.message,
        codigo: erro.code
    });
}
});

app.listen(PORT, () => {
console.log(`Servidor rodando na porta ${PORT}`);
});
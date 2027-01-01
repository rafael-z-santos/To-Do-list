// bcrypt transforma a senha em um hash seguro antes de salva-la no banco.
const bcrypt = require("bcryptjs");
// jsonwebtoken cria e verifica tokens usados para identificar o usuario.
const jwt = require("jsonwebtoken");
// Pool de conexao usado para executar consultas no PostgreSQL.
const db = require("../db");

function criarToken(usuario) {
    // O token guarda o id e o e-mail, expira em um dia e usa JWT_SECRET para assinatura.
    return jwt.sign(
        { id: usuario.id, email: usuario.email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
}

async function register(req, res) {
    try {
        // req.body recebe os dados enviados pelo frontend no formato JSON.
        const { nome, email, senha } = req.body;

        // Impede o cadastro quando campos obrigatorios nao foram enviados.
        if (!nome || !email || !senha) {
            return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios" });
        }

        // Define um tamanho minimo para aumentar a seguranca da senha.
        if (senha.length < 6) {
            return res.status(400).json({ error: "A senha deve ter pelo menos 6 caracteres" });
        }

        // Remove espacos e padroniza o e-mail antes de consultar ou salvar.
        const emailNormalizado = email.trim().toLowerCase();
        const usuarioExistente = await db.query(
            "SELECT id FROM usuarios WHERE email = $1",
            [emailNormalizado]
        );

        // A tabela possui uma restricao UNIQUE no e-mail; o cadastro evita duplicidades antes do INSERT.
        if (usuarioExistente.rows.length > 0) {
            return res.status(409).json({ error: "Este e-mail já está cadastrado" });
        }

        // Gera o hash da senha; o texto original nao deve ser salvo no banco.
        const senhaHash = await bcrypt.hash(senha, 10);
        const resultado = await db.query(
            `INSERT INTO usuarios (nome, email, senha)
             VALUES ($1, $2, $3)
             RETURNING id, nome, email`,
            [nome.trim(), emailNormalizado, senhaHash]
        );

        const usuario = resultado.rows[0];
        const token = criarToken(usuario);

        // 201 indica que o usuario foi criado. Os dados enviados nao incluem a senha.
        return res.status(201).json({ usuario, token });
    } catch (error) {
        console.error("Erro ao cadastrar usuário:", error);
        return res.status(500).json({ error: "Erro ao cadastrar usuário" });
    }
}

async function login(req, res) {
    try {
        const { email, senha } = req.body;

        // Valida se o frontend enviou as duas credenciais.
        if (!email || !senha) {
            return res.status(400).json({ error: "E-mail e senha são obrigatórios" });
        }

        const resultado = await db.query(
            "SELECT id, nome, email, senha FROM usuarios WHERE email = $1",
            [email.trim().toLowerCase()]
        );

        // Nao informa se o e-mail existe ou nao: usa a mesma resposta para falhas de login.
        if (resultado.rows.length === 0) {
            return res.status(401).json({ error: "E-mail ou senha inválidos" });
        }

        const usuario = resultado.rows[0];
        // Compara a senha digitada com o hash armazenado na tabela usuarios.
        const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

        if (!senhaCorreta) {
            return res.status(401).json({ error: "E-mail ou senha inválidos" });
        }

        const token = criarToken(usuario);

        // Retorna os dados publicos do usuario e o token para o frontend iniciar a sessao.
        return res.json({
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            },
            token
        });
    } catch (error) {
        console.error("Erro ao fazer login:", error);
        return res.status(500).json({ error: "Erro ao fazer login" });
    }
}

module.exports = {
    login,
    register
};

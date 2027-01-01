const db = require("../db"); //importa o db que tem a conexão com o banco de dados

async function criarLista(req, res) {
    //req (request) → contém os dados enviados pelo React.
    //res (response) → é usado para responder ao React.

    try {
        const { nome, descricao, cor } = req.body; //constante com od dados enviados pelo React (nome, descrição e cor da lista)
        const usuarioId = req.usuarioId;

        if (!usuarioId) {
         return res.status(401).json({ error: "Usuário não autenticado" });
        }

        if (!nome || !nome.trim()) {
         return res.status(400).json({ error: "O nome da lista é obrigatório" });
        }

        const resultado = await db.query(
            `INSERT INTO lista (nome, descricao, cor, id_usuario)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [nome.trim(), descricao || null, cor || null, usuarioId]
        ); // Insere a nova lista no banco de dados

        return res.status(201).json(resultado.rows[0]);

     } catch (error) {
        console.error("Erro ao criar lista:", error);
        res.status(500).json({ error: "Erro ao criar lista" });
     }
}

async function listarListas(req, res) {
  try {
    const usuarioId = req.usuarioId;

    if (!usuarioId) {
      return res.status(401).json({ error: "Usuário não autenticado" });
    }

    const resultado = await db.query(
      "SELECT * FROM lista WHERE id_usuario = $1 ORDER BY id DESC",
      [usuarioId]
    );

    return res.json(resultado.rows);
  } catch (error) {
    console.error("Erro ao listar listas:", error);
    return res.status(500).json({ error: "Erro ao listar listas" });
  }
}

module.exports = {
  criarLista,
  listarListas,
};
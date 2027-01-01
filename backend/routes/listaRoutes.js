const express = require("express");
const router = express.Router();

const listaController = require("../controllers/listaController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/", authMiddleware,listaController.listarListas);
router.post("/", authMiddleware, listaController.criarLista);

module.exports = router;
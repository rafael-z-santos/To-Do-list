const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// POST /auth/login: encaminha o login para a funcao login do controller.
router.post("/login", authController.login);
// POST /auth/register: encaminha o cadastro para a funcao register do controller.
router.post("/register", authController.register);

module.exports = router;

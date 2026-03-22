const express = require("express");
const router = express.Router();
const { cadastrarUsuario, buscarUsuarios, buscarUsuarioPorId, editarUsuario, deletarUsuario} = require("../controllers/usuarioController");

router.post("/cadastrar", cadastrarUsuario);
router.get("/", buscarUsuarios);
router.get("/:id", buscarUsuarioPorId);
router.put("/:id", editarUsuario);
router.delete("/:id", deletarUsuario);

module.exports = router; 

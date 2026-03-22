const express = require('express');
const router = express.Router();

const { 
  criarPagina, 
  buscarPaginas, 
  buscarPaginaPorId, 
  editarPagina, 
  deletarPagina 
} = require('../controllers/paginaController');


router.post('/criar', criarPagina);

router.get('/', buscarPaginas);

router.get('/:id', buscarPaginaPorId);

router.put('/:id', editarPagina);

router.delete('/:id', deletarPagina);


module.exports = router;
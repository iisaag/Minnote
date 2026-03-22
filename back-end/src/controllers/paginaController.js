const db = require('../db');


// Criar página
const criarPagina = (req, res) => {

  const { titulo_pagina, descricao, conteudo, icone_pagina, id_usuario } = req.body;

  const sql = 'INSERT INTO paginas (titulo_pagina, descricao, conteudo, icone_pagina, id_usuario) VALUES (?, ?, ?, ?, ?)';

  db.query(sql, [titulo_pagina, descricao, conteudo, icone_pagina, id_usuario], (err, result) => {

    if (err) return res.status(500).json({ erro: err.message });

    res.status(201).json({ mensagem: 'Página criada com sucesso!', id: result.insertId });

  });

};


// Buscar todas as páginas
const buscarPaginas = (req, res) => {

  const sql = 'SELECT * FROM paginas';

  db.query(sql, (err, result) => {

    if (err) return res.status(500).json({ erro: err.message });

    res.status(200).json(result);

  });

};


// Buscar página por ID
const buscarPaginaPorId = (req, res) => {

  const { id } = req.params;

  const sql = 'SELECT * FROM paginas WHERE id_pagina = ?';

  db.query(sql, [id], (err, result) => {

    if (err) return res.status(500).json({ erro: err.message });

    if (result.length === 0) return res.status(404).json({ mensagem: 'Página não encontrada!' });

    res.status(200).json(result[0]);

  });

};


// Editar página
const editarPagina = (req, res) => {

  const { id } = req.params;

  const { titulo_pagina, descricao, conteudo, icone_pagina } = req.body;

  const sql = 'UPDATE paginas SET titulo_pagina = ?, descricao = ?, conteudo = ?, icone_pagina = ? WHERE id_pagina = ?';

  db.query(sql, [titulo_pagina, descricao, conteudo, icone_pagina, id], (err, result) => {

    if (err) return res.status(500).json({ erro: err.message });

    if (result.affectedRows === 0) return res.status(404).json({ mensagem: 'Página não encontrada!' });

    res.status(200).json({ mensagem: 'Página atualizada com sucesso!' });

  });

};


// Deletar página
const deletarPagina = (req, res) => {

  const { id } = req.params;

  const sql = 'DELETE FROM paginas WHERE id_pagina = ?';

  db.query(sql, [id], (err, result) => {

    if (err) return res.status(500).json({ erro: err.message });

    if (result.affectedRows === 0) return res.status(404).json({ mensagem: 'Página não encontrada!' });

    res.status(200).json({ mensagem: 'Página deletada com sucesso!' });

  });

};


module.exports = { criarPagina, buscarPaginas, buscarPaginaPorId, editarPagina, deletarPagina };
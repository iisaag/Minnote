const db = require("../db");

const cadastrarUsuario = (req, res) => {
    const { nome_usuario, email, senha} = req.body;

    const sql = "INSERT INTO usuarios (nome_usuario, email, senha) VALUES (?,?,?)";

    db.query(sql, [nome_usuario, email, senha], (err, result) => {
        if (err) {
            return res.status(500).json({erro: err.message});
        }
        res.status(201).json({mensagem: "User created with success!", id: result.insertId });
    });   
};

const buscarUsuarios = (req, res) => {
    const sql = "SELECT * FROM usuarios";
    db.query(sql, (err, result) => {
        if(err) {
            return res.status(500).json({erro: err.message});
        }
        res.status(200).json({result})
    });
};

const buscarUsuarioPorId = (req, res) => {
    const {id} = req.params;
    const sql = "SELECT * FROM usuarios WHERE id_usuario = ?";

    db.query(sql,[id], (err, result) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        };
        if (result.length === 0) {
            return res.status(404).json({mensagem: "Usuário não encontrado!"});
        };
        res.status(200).json(result[0]);
    });
};

const editarUsuario = (req, res) => {
    const {id} = req.params;
    const{nome_usuario, email, senha} = req.body;
    const sql = "UPDATE usuarios SET nome_usuario = ?, email = ?, senha = ? WHERE id_usuario = ?";
     
    db.query(sql, [nome_usuario, email, senha, id], (err, result) => {
        if (err) {
            return res.status(500).json({erro: err.message });
        };
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Usuário não encontrado!"});
        }
        res.status(200).json({mensagem: "Usuário atualizado com sucesso!"});
    });
};

const deletarUsuario = (req, res) => {
    const {id} = req.params;
    const sql = "DELETE FROM usuarios WHERE id_usuario = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({erro: err.message});
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Usuário não encontrado!!"});
        }
        res.status(200).json({mensagem: "Usuário deletado com sucesso!"});
    }); 
}

module.exports = {cadastrarUsuario, buscarUsuarios, buscarUsuarioPorId, editarUsuario, deletarUsuario};
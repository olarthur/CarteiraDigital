/**
 * @file usuarios.js
 * @description Define as rotas da API para gerenciamento de usuários (CRUD).
 * Utiliza o pool de conexões do banco de dados para interagir com a tabela 'usuarios'.
 */
const express = require('express');
const router = express.Router();
const pool = require('../config/database');

/**
 * @route POST /api/usuarios
 * @description Cadastra um novo usuário no banco de dados.
 * @param {Object} req.body - Corpo da requisição.
 * @param {string} req.body.nome - Nome completo do usuário.
 * @param {string} req.body.email - Endereço de e-mail do usuário.
 * @returns {Object} 201 - Objeto contendo o ID gerado, nome, email e mensagem de sucesso.
 */
router.post('/', async (req, res) => {
  try {
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({ erro: 'Nome e email são obrigatórios' });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO usuarios (nome, email, criado_em) VALUES (?, ?, NOW())',
      [nome, email]
    );
    connection.release();

    res.status(201).json({
      id: result.insertId,
      nome,
      email,
      mensagem: 'Usuário criado com sucesso'
    });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route GET /api/usuarios
 * @description Lista todos os usuários cadastrados no banco de dados.
 * @returns {Array<Object>} 200 - Array de objetos com os dados de todos os usuários.
 */
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [usuarios] = await connection.execute('SELECT * FROM usuarios');
    connection.release();

    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route GET /api/usuarios/:id
 * @description Busca os dados de um usuário específico pelo seu ID.
 * @param {string} req.params.id - O ID numérico do usuário passado na URL.
 * @returns {Object} 200 - Dados do usuário, ou 404 caso não seja encontrado.
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [usuarios] = await connection.execute(
      'SELECT * FROM usuarios WHERE id = ?',
      [id]
    );
    connection.release();

    if (usuarios.length === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json(usuarios[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route PUT /api/usuarios/:id
 * @description Atualiza as informações de cadastro (nome e email) de um usuário existente.
 * @param {string} req.params.id - O ID numérico do usuário na URL.
 * @param {string} req.body.nome - Novo nome a ser atualizado.
 * @param {string} req.body.email - Novo email a ser atualizado.
 * @returns {Object} 200 - Mensagem de sucesso, ou 404 caso o usuário não exista no banco.
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email } = req.body;

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json({ mensagem: 'Usuário atualizado com sucesso', id });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route DELETE /api/usuarios/:id
 * @description Remove um usuário permanentemente do banco de dados.
 * @param {string} req.params.id - O ID numérico do usuário a ser deletado.
 * @returns {Object} 200 - Mensagem confirmando a exclusão, ou 404 se não encontrado.
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'DELETE FROM usuarios WHERE id = ?',
      [id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json({ mensagem: 'Usuário deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = router;

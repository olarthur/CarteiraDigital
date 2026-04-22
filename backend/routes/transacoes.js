/**
 * @file transacoes.js
 * @description Define as rotas da API para gerenciamento de transações financeiras.
 * Permite registrar, listar e excluir movimentações de saldo (receitas e despesas).
 */
const express = require('express');
const router = express.Router();
const pool = require('../config/database');

/**
 * @route POST /api/transacoes
 * @description Registra uma nova transação financeira vinculada a um usuário.
 * @param {Object} req.body - Corpo da requisição.
 * @param {number} req.body.usuario_id - ID do usuário dono da transação.
 * @param {string} req.body.tipo - Tipo da transação (ex: 'receita', 'despesa').
 * @param {string} [req.body.descricao] - Descrição opcional da transação.
 * @param {number} req.body.valor - Valor monetário da transação.
 * @param {string} [req.body.moeda='BRL'] - Moeda da transação (padrão: BRL).
 * @returns {Object} 201 - Objeto da transação criada com sucesso.
 */
router.post('/', async (req, res) => {
  try {
    const { usuario_id, tipo, descricao, valor, moeda } = req.body;

    if (!usuario_id || !tipo || !valor) {
      return res.status(400).json({ erro: 'usuario_id, tipo e valor são obrigatórios' });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO transacoes (usuario_id, tipo, descricao, valor, moeda, data) VALUES (?, ?, ?, ?, ?, NOW())',
      [usuario_id, tipo, descricao || null, valor, moeda || 'BRL']
    );
    connection.release();

    res.status(201).json({
      id: result.insertId,
      usuario_id,
      tipo,
      descricao,
      valor,
      moeda,
      mensagem: 'Transação criada com sucesso'
    });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route GET /api/transacoes/usuario/:usuario_id
 * @description Lista todas as transações de um usuário específico, ordenadas da mais recente para a mais antiga.
 * @param {string} req.params.usuario_id - O ID numérico do usuário na URL.
 * @returns {Array<Object>} 200 - Array de transações do usuário.
 */
router.get('/usuario/:usuario_id', async (req, res) => {
  try {
    const { usuario_id } = req.params;
    const connection = await pool.getConnection();
    const [transacoes] = await connection.execute(
      'SELECT * FROM transacoes WHERE usuario_id = ? ORDER BY data DESC',
      [usuario_id]
    );
    connection.release();

    res.json(transacoes);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route GET /api/transacoes
 * @description Lista todas as transações cadastradas no sistema geral.
 * @returns {Array<Object>} 200 - Array com o histórico de todas as transações.
 */
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [transacoes] = await connection.execute(
      'SELECT * FROM transacoes ORDER BY data DESC'
    );
    connection.release();

    res.json(transacoes);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route DELETE /api/transacoes/:id
 * @description Exclui uma transação permanentemente do banco de dados.
 * @param {string} req.params.id - O ID numérico da transação na URL.
 * @returns {Object} 200 - Mensagem de sucesso, ou 404 caso a transação não seja encontrada.
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'DELETE FROM transacoes WHERE id = ?',
      [id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Transação não encontrada' });
    }

    res.json({ mensagem: 'Transação deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = router;

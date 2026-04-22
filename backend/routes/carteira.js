/**
 * @file carteira.js
 * @description Define as rotas da API para gerenciamento da carteira de criptomoedas.
 * Permite adicionar, listar, atualizar e remover ativos (holdings) vinculados a um usuário.
 */
const express = require('express');
const router = express.Router();
const pool = require('../config/database');

/**
 * @route POST /api/carteira
 * @description Adiciona uma nova criptomoeda à carteira do usuário no banco de dados.
 * @param {Object} req.body - Corpo da requisição.
 * @param {number} req.body.usuario_id - ID do usuário dono do ativo.
 * @param {string} req.body.symbol - Símbolo da criptomoeda (ex: 'BTC', 'ETH').
 * @param {number} req.body.quantidade - Quantidade da moeda adquirida.
 * @param {number} [req.body.preco_compra] - Preço unitário pago na compra (padrão: 0).
 * @returns {Object} 201 - Objeto contendo os dados do ativo adicionado e mensagem de sucesso.
 */
router.post('/', async (req, res) => {
  try {
    const { usuario_id, symbol, quantidade, preco_compra } = req.body;

    if (!usuario_id || !symbol || !quantidade) {
      return res.status(400).json({ erro: 'usuario_id, symbol e quantidade são obrigatórios' });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO carteira_criptos (usuario_id, symbol, quantidade, preco_compra, adicionada_em) VALUES (?, ?, ?, ?, NOW())',
      [usuario_id, symbol, quantidade, preco_compra || 0]
    );
    connection.release();

    res.status(201).json({
      id: result.insertId,
      usuario_id,
      symbol,
      quantidade,
      preco_compra,
      mensagem: 'Criptomoeda adicionada à carteira'
    });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route GET /api/carteira/usuario/:usuario_id
 * @description Lista todos os ativos (criptomoedas) presentes na carteira de um usuário específico.
 * @param {string} req.params.usuario_id - O ID numérico do usuário passado na URL.
 * @returns {Array<Object>} 200 - Array com os dados das moedas vinculadas ao usuário.
 */
router.get('/usuario/:usuario_id', async (req, res) => {
  try {
    const { usuario_id } = req.params;
    const connection = await pool.getConnection();
    const [carteira] = await connection.execute(
      'SELECT * FROM carteira_criptos WHERE usuario_id = ? ORDER BY adicionada_em DESC',
      [usuario_id]
    );
    connection.release();

    res.json(carteira);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route PUT /api/carteira/:id
 * @description Atualiza a quantidade e o preço médio de compra de um ativo existente na carteira.
 * @param {string} req.params.id - O ID numérico do registro na carteira.
 * @param {number} req.body.quantidade - Nova quantidade consolidada do ativo.
 * @param {number} req.body.preco_compra - Novo preço médio de compra.
 * @returns {Object} 200 - Mensagem de sucesso, ou 404 caso o ativo não seja encontrado.
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { quantidade, preco_compra } = req.body;

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'UPDATE carteira_criptos SET quantidade = ?, preco_compra = ? WHERE id = ?',
      [quantidade, preco_compra, id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Criptomoeda não encontrada' });
    }

    res.json({ mensagem: 'Criptomoeda atualizada com sucesso', id });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

/**
 * @route DELETE /api/carteira/:id
 * @description Remove completamente um ativo da carteira do usuário no banco de dados.
 * @param {string} req.params.id - O ID numérico do registro do ativo na URL.
 * @returns {Object} 200 - Mensagem confirmando a exclusão, ou 404 se não encontrado.
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'DELETE FROM carteira_criptos WHERE id = ?',
      [id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Criptomoeda não encontrada' });
    }

    res.json({ mensagem: 'Criptomoeda removida da carteira' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = router;

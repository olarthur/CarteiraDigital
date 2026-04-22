/**
 * @file server.js
 * @description Arquivo principal de inicialização e configuração do servidor backend em Node.js/Express.
 * Gerencia variáveis de ambiente, middlewares de segurança/parser e define as rotas da API.
 */
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

/** @type {import('express').Express} Instância principal da aplicação Express */
const app = express();

/** @type {number|string} Porta na qual o servidor irá rodar (variável de ambiente ou 3000 padrão) */
const PORT = process.env.PORT || 3000;

/* ================= MIDDLEWARES ================= */
/**
 * cors: Permite que requisições de outras origens (ex: seu frontend rodando em outra porta) 
 * consigam acessar os dados desta API sem bloqueios do navegador.
 */
app.use(cors());
/** bodyParser.json: Processa automaticamente o corpo de requisições que chegam no formato JSON */
app.use(bodyParser.json());
/** bodyParser.urlencoded: Processa requisições de formulários tradicionais (URL-encoded) */
app.use(bodyParser.urlencoded({ extended: true }));

/* ================= IMPORTAÇÃO DOS MÓDULOS DE ROTAS ================= */
const usuariosRoutes = require('./routes/usuarios');
const transacoesRoutes = require('./routes/transacoes');
const carteiraRoutes = require('./routes/carteira');

/* ================= REGISTRO DE ENDPOINTS DA API ================= */
/** Endpoints relacionados a autenticação e gestão de contas de usuários */
app.use('/api/usuarios', usuariosRoutes);
/** Endpoints relacionados a registro, listagem e exclusão de transações */
app.use('/api/transacoes', transacoesRoutes);
/** Endpoints consolidados para informações de saldo e ativos na carteira */
app.use('/api/carteira', carteiraRoutes);

/**
 * @route GET /api/health
 * @description Endpoint de verificação de status ("Health Check") usado para testar se o servidor está online.
 * @returns {Object} JSON contendo uma mensagem de status positivo.
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server rodando' });
});

/* ================= INICIALIZAÇÃO DO SERVIDOR ================= */
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📊 Acesse: http://localhost:${PORT}/api/health para testar`);
});

/**
 * @file database.js
 * @description Arquivo de configuração de conexão com o banco de dados MySQL.
 * Utiliza a biblioteca 'mysql2/promise' para criar um pool de conexões assíncronas,
 * o que melhora a performance gerenciando múltiplas conexões simultâneas de forma segura.
 */
const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * @constant {mysql.Pool} pool
 * @description Pool de conexões do MySQL instanciado utilizando variáveis de ambiente (.env).
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'carteira_digital',
  waitForConnections: true,  // Aguarda conexões serem liberadas quando o limite é atingido
  connectionLimit: 10,       // Número máximo de conexões simultâneas abertas no banco
  queueLimit: 0,             // Limite de requisições na fila de espera (0 = sem limite)
  enableKeepAlive: true,     // Mantém a conexão viva para não recriar a cada requisição
  keepAliveInitialDelayMs: 0
});

/**
 * Teste de Conexão Inicial
 * @description Tenta obter uma conexão no momento da inicialização do servidor apenas para validar se o banco está online.
 */
pool.getConnection().then(conn => {
  console.log('✓ Conectado ao banco de dados MySQL');
  conn.release();
}).catch(err => {
  console.error('✗ Erro ao conectar ao MySQL:', err.message);
});

module.exports = pool;

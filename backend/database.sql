/* =========================================================================
 * ARQUIVO: database.sql
 * DESCRIÇÃO: Script de inicialização do banco de dados MySQL para a Carteira Digital.
 * Este script cria o banco, as tabelas relacionais (usuários, transações, carteira)
 * e insere alguns dados fictícios para testes iniciais de desenvolvimento.
 * ========================================================================= */

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS carteira_digital;
USE carteira_digital;

/* -------------------------------------------------------------------------
 * TABELA: usuarios
 * DESCRIÇÃO: Armazena os dados básicos dos usuários do sistema.
 * ------------------------------------------------------------------------- */
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,                    -- Identificador numérico único do usuário
  nome VARCHAR(100) NOT NULL,                           -- Nome completo do usuário
  email VARCHAR(100) UNIQUE NOT NULL,                   -- E-mail de login (UNIQUE impede contas duplicadas)
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,        -- Data e hora preenchidas automaticamente no cadastro
  INDEX idx_email (email)
);

/* -------------------------------------------------------------------------
 * TABELA: transacoes
 * DESCRIÇÃO: Histórico de fluxo de caixa fiduciário (receitas e despesas mensais).
 * ------------------------------------------------------------------------- */
CREATE TABLE IF NOT EXISTS transacoes (
  id INT AUTO_INCREMENT PRIMARY KEY,                    -- Identificador único da transação
  usuario_id INT NOT NULL,                              -- Chave estrangeira conectando ao dono da transação
  tipo ENUM('receita', 'despesa') NOT NULL,             -- Trava de segurança: aceita APENAS esses dois valores
  descricao VARCHAR(255),                               -- Título/Motivo (ex: "Conta de Luz", "Salário")
  valor DECIMAL(15, 2) NOT NULL,                        -- Valor monetário padrão (Até 15 dígitos com 2 decimais)
  moeda VARCHAR(10) DEFAULT 'BRL',                      -- Sigla da moeda usada na transação
  data TIMESTAMP DEFAULT CURRENT_TIMESTAMP,             -- Momento exato do registro
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE, -- Se o usuário for apagado, apaga suas transações
  INDEX idx_usuario (usuario_id),
  INDEX idx_data (data)
);

/* -------------------------------------------------------------------------
 * TABELA: carteira_criptos
 * DESCRIÇÃO: Registra os saldos e preços médios de ativos de cripto que o usuário possui.
 * ------------------------------------------------------------------------- */
CREATE TABLE IF NOT EXISTS carteira_criptos (
  id INT AUTO_INCREMENT PRIMARY KEY,                    -- Identificador do ativo salvo
  usuario_id INT NOT NULL,                              -- Dono do ativo
  symbol VARCHAR(20) NOT NULL,                          -- Sigla da moeda (ex: 'BTC', 'ETH')
  quantidade DECIMAL(20, 8) NOT NULL,                   -- DECIMAL com 8 casas decimais, fundamental para frações de cripto (ex: 0.00005000 BTC)
  preco_compra DECIMAL(15, 2),                          -- Preço médio pago na unidade do ativo
  adicionada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    -- Data da adição
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE, -- Se o usuário for apagado, apaga seus fundos
  INDEX idx_usuario (usuario_id),
  INDEX idx_symbol (symbol),
  UNIQUE KEY unique_user_crypto (usuario_id, symbol)    -- Regra que impede ter "duas linhas de Bitcoin" para a mesma pessoa, forçando um UPDATE.
);

/* =========================================================================
 * DADOS DE TESTE (SEED)
 * Scripts para popular o banco de dados com dados iniciais para testes da API.
 * ========================================================================= */

-- Inserir usuário de exemplo
INSERT INTO usuarios (nome, email) VALUES ('Usuário Teste', 'teste@example.com');

-- Inserir transações de exemplo
INSERT INTO transacoes (usuario_id, tipo, descricao, valor, moeda) VALUES 
  (1, 'receita', 'Salário', 3000.00, 'BRL'),
  (1, 'despesa', 'Alimentação', 500.00, 'BRL');

-- Inserir criptomoeda de exemplo
INSERT INTO carteira_criptos (usuario_id, symbol, quantidade, preco_compra) VALUES
  (1, 'BTC', 0.5, 45000.00),
  (1, 'ETH', 2.5, 3000.00);

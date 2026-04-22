# 💰 Carteira Digital - Gerenciador de Patrimônio

![Status](https://img.shields.io/badge/Status-Em_Desenvolvimento-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=flat&logo=javascript&logoColor=F7DF1E)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=flat&logo=mysql&logoColor=white)

Aplicação web para gerenciar finanças pessoais e carteira de criptomoedas.
O projeto une um dashboard financeiro fiduciário (renda e despesas mensais) com um portfólio completo de investimentos em criptomoedas (lucro, preços médios e gráficos 3D interativos).

## ✨ Funcionalidades

- **Dashboard Financeiro Completo**: 6 cards interativos (Renda, Despesa, Saldo Livre, Valor da Carteira, Total Investido e Resultado/Lucro).
- **Gestão Fiduciária**: Cadastro de rendas mensais e controle minucioso de despesas categorizadas.
- **Portfólio de Criptomoedas**: Adição de mais de 300 moedas suportadas com cálculo automático de preço médio de compra.
- **Análise de Lucro/Prejuízo**: Cálculo em tempo real do retorno sobre o investimento (ROI).
- **Gráficos 3D Customizados**: Gráficos de Pizza e Barras gerados puramente com SVG (sem bibliotecas externas pesadas).
- **Persistência Híbrida**: Funciona 100% offline via `localStorage` ou online integrado ao backend em `Node.js` com `MySQL`.

## 🚀 Como executar

### Opção 1: Frontend (Modo Local/Offline)
1. Abra `index.html/index.html` no navegador.
2. Ou use um servidor local como Live Server.
3. A aplicação carregará automaticamente e salvará os dados no navegador.

### Opção 2: Fullstack (Frontend + Backend + Banco de Dados)
1. Abra o terminal em `backend`
2. Execute:
   ```bash
   npm install
   ```
3. Crie um banco de dados MySQL e importe o arquivo `database.sql`.
4. Crie o arquivo `.env` a partir de `.env.example` e configure suas credenciais:
   ```ini
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=suasenha
   DB_NAME=carteira_digital
   PORT=3000
   ```
5. Execute o servidor:
   ```bash
   npm start
   ```
6. O backend ficará disponível em `http://localhost:3000`.

## 📁 Estrutura do projeto

```
Carteira-Digital/
├── index.html/index.html
├── cssstyle.css/css/style.css
├── jsapp.js/js/app.js
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── config/
│   └── database.sql
```

## Documentação

- [README-INTEGRACAO.md](README-INTEGRACAO.md) - Guia completo de integração backend + frontend
- [README-ARQUITETURA.md](README-ARQUITETURA.md) - Arquitetura da aplicação e modelo de banco de dados
- [ANALISE-SEGURANCA.md](ANALISE-SEGURANCA.md) - Análise de segurança, redundâncias e checklist

## Observações

- O frontend funciona de forma independente usando `localStorage`.
- O backend serve como API opcional para persistência em MySQL.
- Os dados do frontend são carregados diretamente do navegador.

## Recursos principais

- Cadastro e visualização de receitas e despesas
- Registro de transações de criptomoedas
- Relatórios de mapa de calor financeiro
- Responsividade para telas pequenas e grandes
- Interface escura moderna com Tailwind CSS e Lucide Icons

# API REST - Classic & Rock Music Store

Atividade da UC10 (Técnico em Desenvolvimento de Sistemas, SENAC): API REST com **Node.js, Express e MySQL**.

**Tabela escolhida:** `produto` (relacionada com `categoria`, conforme a modelagem de dados).

## Tecnologias

- Node.js (ES Modules)
- Express
- MySQL com `mysql2`
- dotenv e cors
- nodemon (desenvolvimento)

## Estrutura

```
backend/
├── database/schema.sql          # criação do banco, tabelas e dados iniciais
├── postman/                     # coleção para importar no Postman
├── src/
│   ├── config/db.js             # conexão com o MySQL (pool)
│   ├── controllers/produtoController.js
│   ├── routes/produtoRoutes.js
│   └── server.js
├── .env.example
└── package.json
```

## Como rodar

1. Crie o banco e as tabelas executando o arquivo `database/schema.sql` no MySQL
   (Workbench ou terminal: `mysql -u root -p < database/schema.sql`).
2. Copie `.env.example` para `.env` e coloque a sua senha do MySQL.
3. Instale e rode:

```bash
npm install
npm run dev
```

A API sobe em `http://localhost:3000`.

## Tabela produto

| Campo | Tipo | Observação |
| --- | --- | --- |
| codProd | INT | chave primária, auto incremento |
| nome | VARCHAR(100) | obrigatório |
| descricao | VARCHAR(100) | opcional |
| preco | DECIMAL(10,2) | obrigatório |
| estoque | INT | obrigatório |
| codCat | INT | chave estrangeira para `categoria` |

## Endpoints

| Verbo | Rota | Descrição | Retornos |
| --- | --- | --- | --- |
| GET | `/produtos` | Lista todos os registros | 200, 500 |
| GET | `/produtos/busca?nome=guitarra` | Busca pelo nome (parcial) | 200, 404, 500 |
| GET | `/produtos/:codigo` | Busca pelo código | 200, 404, 500 |
| POST | `/produtos` | Cadastra um novo registro | 201, 400, 500 |
| PUT | `/produtos/:codigo` | Atualiza um registro | 200, 404, 400, 500 |
| DELETE | `/produtos/:codigo` | Exclui um registro | 200, 404, 500 |

Além dos códigos pedidos (200, 201, 404 e 500), a API devolve **400** quando os dados enviados são inválidos (campo faltando, preço negativo, categoria que não existe).

### Exemplo de corpo (POST e PUT)

```json
{
  "nome": "Violão Nylon Clássico",
  "descricao": "Violão acústico com cordas de nylon",
  "preco": 899.90,
  "estoque": 12,
  "codCat": 1
}
```

## Testes no Postman

Importe o arquivo `postman/classic-rock-api.postman_collection.json` (Import > File).
Rode as requisições na ordem: o POST cria o produto de código 8, que o DELETE usa depois.

## Versionamento

O `.gitignore` já ignora `node_modules/` e `.env`. Nunca suba o `.env` para o GitHub; use o `.env.example` como modelo.

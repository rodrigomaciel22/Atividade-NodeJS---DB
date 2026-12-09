-- Banco de dados da Classic & Rock Music Store
-- Tabela escolhida para a API: produto (com a tabela categoria, que ela referencia)

CREATE DATABASE IF NOT EXISTS classic_rock_store
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE classic_rock_store;

-- Categoria (necessária por causa da chave estrangeira codCat de produto)
CREATE TABLE IF NOT EXISTS categoria (
  codCat         INT AUTO_INCREMENT PRIMARY KEY,
  nome_categoria VARCHAR(100) NOT NULL,
  descricao      VARCHAR(100) NULL
);

-- Produto, seguindo os atributos da modelagem
CREATE TABLE IF NOT EXISTS produto (
  codProd   INT AUTO_INCREMENT PRIMARY KEY,
  nome      VARCHAR(100)  NOT NULL,
  descricao VARCHAR(100)  NULL,
  preco     DECIMAL(10,2) NOT NULL,
  estoque   INT           NOT NULL DEFAULT 0,
  codCat    INT           NOT NULL,
  CONSTRAINT fk_produto_categoria
    FOREIGN KEY (codCat) REFERENCES categoria (codCat)
);

-- Dados iniciais (mesmas categorias da vitrine do site)
INSERT INTO categoria (nome_categoria, descricao) VALUES
  ('Guitarras',       'Guitarras, violões e acessórios'),
  ('Baterias',        'Kits, pratos e baquetas'),
  ('Teclados',        'Teclados, pianos e controladores'),
  ('Fones de ouvido', 'Fones de estúdio e monitoração'),
  ('Microfones',      'Microfones para voz e instrumentos'),
  ('Baixos',          'Baixos, cubos e cordas');

INSERT INTO produto (nome, descricao, preco, estoque, codCat) VALUES
  ('Guitarra Stratocaster', 'Guitarra elétrica com 3 captadores single coil', 3299.90, 8, 1),
  ('Guitarra Les Paul',     'Guitarra elétrica com 2 humbuckers',             4599.00, 5, 1),
  ('Bateria Acústica 5 peças', 'Kit completo com ferragens e banco',          5890.00, 3, 2),
  ('Teclado Arranjador 61 teclas', 'Teclado com ritmos e sons variados',      1890.50, 10, 3),
  ('Fone de Estúdio Profissional', 'Fone fechado para mixagem',                799.90, 15, 4),
  ('Microfone Dinâmico', 'Microfone de mão para voz ao vivo',                  349.90, 20, 5),
  ('Baixo 4 cordas', 'Contrabaixo elétrico com captador duplo',               2790.00, 6, 6);

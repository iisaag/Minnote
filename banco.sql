-- ================================
-- Tabela: usuarios
-- ================================
CREATE TABLE usuarios (
  id_usuario INT PRIMARY KEY AUTO_INCREMENT,
  nome_usuario VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);
 
-- ================================
-- Tabela: categorias
-- ================================
CREATE TABLE categorias (
  id_categoria INT PRIMARY KEY AUTO_INCREMENT,
  nome_categoria VARCHAR(100) NOT NULL,
  cor VARCHAR(20),
  id_usuario INT,
  descricao TEXT, 
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);
 
-- ================================
-- Tabela: paginas
-- ================================
CREATE TABLE paginas (
  id_pagina INT PRIMARY KEY AUTO_INCREMENT,
  titulo_pagina VARCHAR(100),
  conteudo TEXT,
  icone_pagina VARCHAR(500) CHARACTER SET utf8mb4,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  id_usuario INT,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);
 
-- ================================
-- Tabela: pagina_categoria
-- ================================
CREATE TABLE pagina_categoria (
  id_pagina INT,
  id_categoria INT,
  PRIMARY KEY (id_pagina, id_categoria),
  FOREIGN KEY (id_pagina) REFERENCES paginas(id_pagina),
  FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);
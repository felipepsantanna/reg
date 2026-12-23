-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'anunciante') NOT NULL,
    status ENUM('ativo', 'inativo', 'primeiro acesso') NOT NULL,
    reset_token VARCHAR(255) NULL,
    reset_token_expiry DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    user_updated_at DATETIME NULL DEFAULT NULL
);

-- Tabela de dados de cadastro dos usuários
CREATE TABLE IF NOT EXISTS user_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    nome VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    sexo VARCHAR(50) NOT NULL,
    id_anuncio VARCHAR(100) NULL DEFAULT NULL,
    classe_especial ENUM('sim', 'nao') NOT NULL DEFAULT 'nao',
    tamanho_dote VARCHAR(50),
    idade VARCHAR(3) NOT NULL,
    altura VARCHAR(10) NOT NULL,
    peso VARCHAR(10) NOT NULL,
    local_atendimento JSON NOT NULL,
    atende JSON NOT NULL,
    forma_pagamento JSON NOT NULL,
    redes_sociais JSON NOT NULL,
    descricao TEXT,
    status ENUM('pending', 'approved', 'rejected') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de mídias
CREATE TABLE IF NOT EXISTS media (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('image', 'video') NOT NULL,
    thumbnail VARCHAR(255) NOT NULL,
    url VARCHAR(255) NOT NULL,
    position INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL DEFAULT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
); 

CREATE TABLE audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  field VARCHAR(255) NOT NULL,
  oldValue TEXT,
  newValue TEXT,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed BOOLEAN DEFAULT FALSE
);
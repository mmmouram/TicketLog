-- Flyway Migration: V1__init.sql
-- Banco: PostgreSQL
-- Estrutura inicial para modernização do sistema FuelDesbloq (CFML → Java 21 + Spring Boot 3 + React 18)
-- Tabelas principais para desbloqueio de lote de cartões

CREATE TABLE cliente (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tipo_cartao (
    id SERIAL PRIMARY KEY,
    descricao VARCHAR(100) NOT NULL
);

CREATE TABLE motivo_bloqueio (
    id SERIAL PRIMARY KEY,
    descricao VARCHAR(255) NOT NULL
);

CREATE TABLE lote_embosse (
    id SERIAL PRIMARY KEY,
    cd_cliente INTEGER NOT NULL REFERENCES cliente(id),
    cd_tipo_cartao INTEGER NOT NULL REFERENCES tipo_cartao(id),
    dt_cadastro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dt_finalizacao TIMESTAMP,
    nr_quantidade_cartao INTEGER NOT NULL,
    nr_desbloqueados INTEGER NOT NULL DEFAULT 0,
    nr_cart_usu_canc INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE usuario_cartao (
    id SERIAL PRIMARY KEY,
    cd_cliente INTEGER NOT NULL REFERENCES cliente(id),
    nome VARCHAR(100) NOT NULL,
    dt_cancelamento TIMESTAMP,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cartao_usuario_cartao (
    id SERIAL PRIMARY KEY,
    cd_usuario_cartao INTEGER NOT NULL REFERENCES usuario_cartao(id),
    cd_lote_embosse INTEGER NOT NULL REFERENCES lote_embosse(id),
    nr_cartao VARCHAR(32) NOT NULL,
    nr_via_cartao INTEGER NOT NULL DEFAULT 1,
    identificador_cartao VARCHAR(64),
    dt_desativacao TIMESTAMP
);

CREATE TABLE bloqueio (
    id SERIAL PRIMARY KEY,
    cd_cliente INTEGER NOT NULL REFERENCES cliente(id),
    cd_tipo_cartao INTEGER NOT NULL REFERENCES tipo_cartao(id),
    cd_motivo_bloqueio INTEGER NOT NULL REFERENCES motivo_bloqueio(id),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bloqueio_cartao_usuario_cartao (
    id SERIAL PRIMARY KEY,
    cd_bloqueio INTEGER NOT NULL REFERENCES bloqueio(id),
    nr_cartao VARCHAR(32) NOT NULL,
    nr_via_cartao INTEGER NOT NULL DEFAULT 1,
    dt_desbloqueio TIMESTAMP,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela temporária para desbloqueio em lote (simula WEB_TEMPORARIA do CF)
CREATE TABLE web_temporaria (
    id SERIAL PRIMARY KEY,
    cd_usuario_cartao INTEGER NOT NULL REFERENCES usuario_cartao(id),
    nr_cartao VARCHAR(32) NOT NULL,
    nr_via_cartao INTEGER NOT NULL DEFAULT 1,
    cd_secao VARCHAR(64) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuários do sistema (para autenticação, se necessário)
CREATE TABLE usuario_web (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Dados mínimos para testes
INSERT INTO cliente (nome, email) VALUES ('Cliente Demo', 'cliente@demo.com');
INSERT INTO tipo_cartao (descricao) VALUES ('Cartão Combustível');
INSERT INTO motivo_bloqueio (descricao) VALUES ('Bloqueio por segurança');

-- Usuário admin padrão (senha: admin123, hash deve ser gerada via backend)
INSERT INTO usuario_web (username, password_hash, email) VALUES ('admin', '$2a$10$hashdeexemplo', 'admin@demo.com');

-- Exemplo de lote, usuário e cartões
INSERT INTO lote_embosse (cd_cliente, cd_tipo_cartao, dt_cadastro, nr_quantidade_cartao)
VALUES (1, 1, NOW(), 2);

INSERT INTO usuario_cartao (cd_cliente, nome) VALUES (1, 'Usuário 1'), (1, 'Usuário 2');

INSERT INTO cartao_usuario_cartao (cd_usuario_cartao, cd_lote_embosse, nr_cartao, identificador_cartao)
VALUES (1, 1, '1234567890123456', 'Cartão 1'), (2, 1, '6543210987654321', 'Cartão 2');

INSERT INTO bloqueio (cd_cliente, cd_tipo_cartao, cd_motivo_bloqueio)
VALUES (1, 1, 1);

INSERT INTO bloqueio_cartao_usuario_cartao (cd_bloqueio, nr_cartao, nr_via_cartao)
VALUES (1, '1234567890123456', 1), (1, '6543210987654321', 1);

-- Índices para performance
CREATE INDEX idx_cartao_usuario_cartao_lote ON cartao_usuario_cartao(cd_lote_embosse);
CREATE INDEX idx_bloqueio_cartao_usuario_cartao_bloqueio ON bloqueio_cartao_usuario_cartao(cd_bloqueio);

-- Fim da migration inicial
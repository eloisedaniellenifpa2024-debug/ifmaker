-- Tabela de sensores
CREATE TABLE sensores (
    id SERIAL PRIMARY KEY,
    identificacao VARCHAR(50) UNIQUE NOT NULL,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    estado VARCHAR(20) DEFAULT 'ativo',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de leituras
CREATE TABLE leituras (
    id SERIAL PRIMARY KEY,
    sensor_id INTEGER NOT NULL REFERENCES sensores(id) ON DELETE CASCADE,
    temperatura NUMERIC(5,2) NOT NULL,
    umidade_ar NUMERIC(5,2) NOT NULL,
    umidade_solo NUMERIC(5,2) NOT NULL,
    irrigacao BOOLEAN NOT NULL DEFAULT FALSE,
    chuva BOOLEAN DEFAULT FALSE,
    data_leitura TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para melhorar a performance das consultas
CREATE INDEX idx_leituras_sensor ON leituras(sensor_id);
CREATE INDEX idx_leituras_data ON leituras(data_leitura DESC);
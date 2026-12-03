-- Inserir sensores
INSERT INTO sensores (identificacao, nome, descricao, estado) VALUES
('IRR-001', 'Sensor Estufa A', 'Monitoramento da estufa principal', 'ativo'),
('IRR-002', 'Sensor Campo B', 'Monitoramento do campo aberto', 'ativo'),
('IRR-003', 'Sensor Viveiro C', 'Monitoramento do viveiro de mudas', 'ativo');

-- Inserir leituras de exemplo (com datas relativas ao momento atual)
INSERT INTO leituras (sensor_id, temperatura, umidade_ar, umidade_solo, irrigacao, chuva, data_leitura) VALUES
(1, 28.5, 65.0, 42.0, false, false, NOW() - INTERVAL '5 hours'),
(1, 29.1, 63.5, 38.0, true,  false, NOW() - INTERVAL '4 hours'),
(1, 27.8, 68.2, 55.0, false, true,  NOW() - INTERVAL '3 hours'),
(1, 26.4, 72.0, 60.5, false, true,  NOW() - INTERVAL '2 hours'),
(1, 28.0, 66.8, 48.3, true,  false, NOW() - INTERVAL '1 hour'),
(1, 29.5, 64.0, 45.0, false, false, NOW()),

(2, 31.2, 58.0, 30.5, true,  false, NOW() - INTERVAL '3 hours'),
(2, 30.8, 60.2, 35.0, false, false, NOW() - INTERVAL '1 hour'),
(2, 29.9, 62.5, 40.2, false, false, NOW()),

(3, 25.3, 75.0, 68.0, false, true,  NOW() - INTERVAL '2 hours'),
(3, 24.8, 78.5, 72.0, false, true,  NOW());
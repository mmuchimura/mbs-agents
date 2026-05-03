-- Seed data: 6 example products
INSERT INTO products (name, slug, description, price_cents, currency, metadata)
VALUES
('Mate Dev - Acero', 'mate-dev-acero', 'Mate de acero inoxidable con grabado "Dev". Ideal para programadores.', 45000, 'ARS', '{"material":"acero","capacity":"450ml","tags":["programador","acero"]}'),
('Mate Retro - Madera', 'mate-retro-madera', 'Mate de madera con estilo retro y soporte antideslizante.', 35000, 'ARS', '{"material":"madera","capacity":"400ml","tags":["clásico","madera"]}'),
('Mate Minimal - Cerámica', 'mate-minimal-ceramica', 'Mate blanco minimalista de cerámica para oficina.', 30000, 'ARS', '{"material":"cerámica","capacity":"450ml","tags":["minimal","cerámica"]}'),
('Bombilla Tech', 'bombilla-tech', 'Bombilla de acero inoxidable con filtro fino.', 8000, 'ARS', '{"type":"bombilla","material":"acero"}'),
('Mate Combo - Starter', 'mate-combo-starter', 'Combo: mate + bombilla + bolsita de yerba (edición inicio).', 65000, 'ARS', '{"combo":true,"items":["mate","bombilla","yerba"]}'),
('Kit Dev Pro', 'kit-dev-pro', 'Kit para el dev serio: mate de acero + funda + termo pequeño.', 95000, 'ARS', '{"kit":true,"premium":true}');

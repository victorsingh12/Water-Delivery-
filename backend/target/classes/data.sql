-- Seed admin and water types
INSERT INTO users (id, name, email, password, phone, address, role, token, created_at) VALUES (1,'Admin','admin@water.com','$2a$10$u0eYH3Q8pN6kQyYzkdWw7eQxZ7xQXo5zWQ0Q9kQF/8pQ2GkM3T9aG','0000000000','Admin HQ','ADMIN','admintoken', NOW());
INSERT INTO users (id, name, email, password, phone, address, role, token, created_at) VALUES (2,'Test User','test@example.com','$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi','1234567890','Test Address','USER','', NOW());

INSERT INTO water_type (id, name, liters, price_per_liter, category) VALUES (1,'20 Liter Can',20,20.0,'DOMESTIC');
INSERT INTO water_type (id, name, liters, price_per_liter, category) VALUES (2,'50 Liter Drum',50,20.0,'DOMESTIC');
INSERT INTO water_type (id, name, liters, price_per_liter, category) VALUES (3,'500 Liter Tank',500,20.0,'DOMESTIC');
INSERT INTO water_type (id, name, liters, price_per_liter, category) VALUES (4,'1000 Liter Industrial Tank',1000,15.789,'INDUSTRIAL');

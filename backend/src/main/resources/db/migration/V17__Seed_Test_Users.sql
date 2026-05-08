-- V17__Seed_Test_Users.sql

INSERT INTO users (id, name, email, password, role, membership_tier, vtcoin_balance) VALUES 
('t13e4567-e89b-12d3-a456-426614174000', 'Test Free', 'free@test.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'FREE', 100),
('t23e4567-e89b-12d3-a456-426614174000', 'Test Pro', 'pro@test.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'PRO', 500),
('t33e4567-e89b-12d3-a456-426614174000', 'Test Elite', 'elite@test.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'ELITE', 1000),
('o13e4567-e89b-12d3-a456-426614174000', 'Google User', 'mock_google@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'FREE', 100),
('o23e4567-e89b-12d3-a456-426614174000', 'Facebook User', 'mock_facebook@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'FREE', 100),
('o33e4567-e89b-12d3-a456-426614174000', 'Instagram User', 'mock_instagram@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'FREE', 100),
('o43e4567-e89b-12d3-a456-426614174000', 'X User', 'mock_x@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'FREE', 100),
('o53e4567-e89b-12d3-a456-426614174000', 'TikTok User', 'mock_tiktok@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'FREE', 100)
ON CONFLICT (email) DO UPDATE SET membership_tier = EXCLUDED.membership_tier, vtcoin_balance = EXCLUDED.vtcoin_balance;

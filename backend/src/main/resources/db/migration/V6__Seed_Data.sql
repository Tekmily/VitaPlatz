-- V6__Seed_Data.sql

-- Users
INSERT INTO users (id, name, email, password, role) VALUES 
('123e4567-e89b-12d3-a456-426614174000', 'Yusuf Tekmil', 'yusuftekmil.YT@gmail.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_ADMIN');

-- Clubs
INSERT INTO clubs (id, name, city, description, rating) VALUES 
('223e4567-e89b-12d3-a456-426614174001', 'Vita Tennis Club', 'Istanbul', 'Premium tennis experience', 4.8),
('223e4567-e89b-12d3-a456-426614174002', 'Padel Plaza', 'Ankara', 'Best padel courts in town', 4.5);

-- Courts
INSERT INTO courts (id, club_id, name, type, price_per_hour) VALUES 
('323e4567-e89b-12d3-a456-426614174003', '223e4567-e89b-12d3-a456-426614174001', 'Center Court', 'TENNIS', 150.0),
('323e4567-e89b-12d3-a456-426614174003', '223e4567-e89b-12d3-a456-426614174002', 'Glass Court 1', 'PADDLE', 200.0);

-- Posts
INSERT INTO posts (id, user_id, content, media_url, media_type, likes, views) VALUES 
('423e4567-e89b-12d3-a456-426614174004', '123e4567-e89b-12d3-a456-426614174000', 'Vitaplatz yayında! 🎾', 'https://images.unsplash.com/photo-1595435066348-26614174000?auto=format&fit=crop&q=80', 'IMAGE', 42, 150);

-- Matches
INSERT INTO matches (id, sport, title, level, max_participants, current_participants, organizer_id) VALUES 
('523e4567-e89b-12d3-a456-426614174005', 'Tennis', 'Haftalık Dostluk Maçı', 'INTERMEDIATE', 4, 3, '123e4567-e89b-12d3-a456-426614174000');

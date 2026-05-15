-- V31__Add_Sample_Teammates.sql

-- Add sample teammates if they don't exist
INSERT INTO users (id, name, email, password, role, city, profile_image, bio, preferred_sport, searching_for_teammates, searching_until) VALUES
('u0000000-0000-0000-0000-000000000001', 'Ahmet Yılmaz', 'ahmet.y@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'İstanbul', 'https://i.pravatar.cc/150?u=a1', 'Futbol oynamayı seviyorum, defans oyuncusuyum.', 'Football', true, CURRENT_TIMESTAMP + INTERVAL '10 days'),
('u0000000-0000-0000-0000-000000000002', 'Mehmet Kaya', 'mehmet.k@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'Ankara', 'https://i.pravatar.cc/150?u=a2', 'Basketbol turnuvası için takım arıyorum.', 'Basketball', true, CURRENT_TIMESTAMP + INTERVAL '10 days'),
('u0000000-0000-0000-0000-000000000003', 'Ayşe Demir', 'ayse.d@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'İzmir', 'https://i.pravatar.cc/150?u=a3', 'Tenis partneri arıyorum. Hafta sonları korttayım.', 'Tennis', true, CURRENT_TIMESTAMP + INTERVAL '10 days'),
('u0000000-0000-0000-0000-000000000004', 'Can Yücel', 'can.y@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnO6xeUwKy6hBoS.vM9.j3U1M1S8S8S8S8', 'ROLE_USER', 'Antalya', 'https://i.pravatar.cc/150?u=a4', 'Voleybol tutkunuyum, amatör ruhla profesyonel oyun.', 'Volleyball', true, CURRENT_TIMESTAMP + INTERVAL '10 days')
ON CONFLICT (email) DO UPDATE SET searching_for_teammates = true, searching_until = CURRENT_TIMESTAMP + INTERVAL '10 days', preferred_sport = EXCLUDED.preferred_sport;

INSERT INTO teammate_preferences (id, user_id, branch_id, skill_level, preferred_gender, preferred_age_range, searching_for_teammates) VALUES
(uuid_generate_v4(), 'u0000000-0000-0000-0000-000000000001', 'Football', 'Orta', 'Erkek', '20-30', true),
(uuid_generate_v4(), 'u0000000-0000-0000-0000-000000000002', 'Basketball', 'İleri', 'Farketmez', '20-40', true),
(uuid_generate_v4(), 'u0000000-0000-0000-0000-000000000003', 'Tennis', 'Başlangıç', 'Kadın', '25-35', true),
(uuid_generate_v4(), 'u0000000-0000-0000-0000-000000000004', 'Volleyball', 'Orta', 'Karma', '18-45', true)
ON CONFLICT DO NOTHING;

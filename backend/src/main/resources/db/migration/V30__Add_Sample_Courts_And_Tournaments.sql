-- V30__Add_Sample_Courts_And_Tournaments.sql

-- Add some reliable sample clubs if they don't exist
INSERT INTO clubs (id, name, city, description, rating) VALUES 
('c0000000-0000-0000-0000-000000000001', 'Olimpiyat Spor Kompleksi', 'İstanbul', 'İstanbul''un en büyük spor kompleksi', 4.9),
('c0000000-0000-0000-0000-000000000002', 'Kadıköy Basketbol Arena', 'İstanbul', 'Profesyonel parke basketbol sahaları', 4.7)
ON CONFLICT (id) DO NOTHING;

-- Add Sample Courts
INSERT INTO courts (
    id, club_id, name, type, price_per_hour, location, lat, lng, 
    currency, rating, occupancy, sport, description, max_players
) VALUES 
(
    'e0000000-0000-0000-0000-000000000001', 
    'c0000000-0000-0000-0000-000000000001', 
    'Olimpiyat Merkez Halı Saha', 
    'FOOTBALL', 
    500.0, 
    'Başakşehir, İstanbul', 
    41.0744, 28.7656, 
    'TRY', 4.8, 60, 'Football', 
    'Profesyonel suni çim, FIFA standartlarında aydınlatma ve geniş tribün.', 14
),
(
    'e0000000-0000-0000-0000-000000000002', 
    'c0000000-0000-0000-0000-000000000001', 
    'Olimpiyat Yan Saha 1', 
    'FOOTBALL', 
    300.0, 
    'Başakşehir, İstanbul', 
    41.0750, 28.7660, 
    'TRY', 4.5, 30, 'Football', 
    '7x7 maçlar için ideal aydınlatmalı futbol sahası.', 14
),
(
    'e0000000-0000-0000-0000-000000000003', 
    'c0000000-0000-0000-0000-000000000002', 
    'Kadıköy Merkez Basketbol', 
    'BASKETBALL', 
    200.0, 
    'Kadıköy, İstanbul', 
    40.9847, 29.0259, 
    'TRY', 4.9, 80, 'Basketball', 
    'Kapalı spor salonu, FIBA onaylı parke zemin.', 10
),
(
    'e0000000-0000-0000-0000-000000000004', 
    'c0000000-0000-0000-0000-000000000002', 
    'Moda Sahil Pota', 
    'BASKETBALL', 
    0.0, 
    'Moda, Kadıköy, İstanbul', 
    40.9800, 29.0200, 
    'TRY', 4.2, 50, 'Basketball', 
    'Açık hava ücretsiz sokak basketbolu sahası.', 10
)
ON CONFLICT (id) DO NOTHING;

-- Add Sample Tournaments
INSERT INTO tournaments (
    id, title, start_date, end_date, max_participants, 
    status, location, lat, lng, reward, sport
) VALUES 
(
    't0000000-0000-0000-0000-000000000001',
    'Bahar Kupası Elemeleri',
    CURRENT_TIMESTAMP + INTERVAL '10 days',
    CURRENT_TIMESTAMP + INTERVAL '15 days',
    16, 'UPCOMING',
    'Olimpiyat Yan Saha', 41.0750, 28.7660,
    '10.000 TL Nakit Ödül + Kupa', 'Football'
),
(
    't0000000-0000-0000-0000-000000000002',
    'Şehir Şampiyonası Finali',
    CURRENT_TIMESTAMP + INTERVAL '7 days',
    CURRENT_TIMESTAMP + INTERVAL '7 days',
    8, 'UPCOMING',
    'Kadıköy Arena', 40.9847, 29.0259,
    'Sponsorluk Anlaşması', 'Basketball'
),
(
    't0000000-0000-0000-0000-000000000003',
    'Yaz Tenis Master Turnuvası',
    CURRENT_TIMESTAMP + INTERVAL '30 days',
    CURRENT_TIMESTAMP + INTERVAL '40 days',
    32, 'UPCOMING',
    'TED Kortları', 41.1401, 29.0520,
    'Grand Slam Seyahati', 'Tennis'
)
ON CONFLICT (id) DO NOTHING;

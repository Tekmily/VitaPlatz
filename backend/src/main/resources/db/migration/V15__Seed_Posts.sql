-- V15__Seed_Posts.sql

DO $$
DECLARE
    first_user_id UUID := (SELECT id FROM users LIMIT 1);
BEGIN
    IF first_user_id IS NOT NULL THEN
        FOR i IN 1..50 LOOP
            INSERT INTO posts (id, content, media_url, media_type, user_id, created_at, likes, shares, reposts, views, hashtags)
            VALUES (
                gen_random_uuid(),
                CASE 
                    WHEN i % 3 = 0 THEN 'Harika bir maç çıkardık! #football #vita'
                    WHEN i % 3 = 1 THEN 'Bugün antrenmandan kesitler...'
                    ELSE 'Bu akşamki tenis maçı için heyecanlıyım.'
                END,
                CASE 
                    WHEN i % 3 = 0 THEN 'https://images.unsplash.com/photo-1574629810360-7efbbe195018'
                    WHEN i % 3 = 1 THEN 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'
                    ELSE 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0'
                END,
                CASE 
                    WHEN i % 3 = 0 THEN 'IMAGE'
                    WHEN i % 3 = 1 THEN 'VIDEO'
                    ELSE 'IMAGE'
                END,
                first_user_id,
                NOW() - (i * INTERVAL '1 hour'),
                (random() * 100)::int,
                (random() * 20)::int,
                (random() * 10)::int,
                (random() * 500)::int,
                ARRAY['#sport', '#vitaplatz']
            );
        END LOOP;
    END IF;
END $$;

-- V8__Update_Tournaments_Schema.sql
ALTER TABLE tournaments ALTER COLUMN status SET DEFAULT 'UPCOMING';
ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS organizer_id UUID REFERENCES users(id);
ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS rules TEXT;
ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS image_url VARCHAR(255);

-- Turnuva Katılımcıları (Many-to-Many)
CREATE TABLE IF NOT EXISTS tournament_participants (
    tournament_id UUID REFERENCES tournaments(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (tournament_id, user_id)
);

-- V2__Update_Matches_Schema.sql
ALTER TABLE matches ADD COLUMN IF NOT EXISTS title VARCHAR(255);
ALTER TABLE matches ADD COLUMN IF NOT EXISTS level VARCHAR(50);
ALTER TABLE matches ADD COLUMN IF NOT EXISTS max_participants INTEGER;
ALTER TABLE matches ADD COLUMN IF NOT EXISTS current_participants INTEGER DEFAULT 1;
ALTER TABLE matches ADD COLUMN IF NOT EXISTS organizer_id UUID REFERENCES users(id);

-- Rename start_time to start_at for clarity if needed, but let's just keep it or add alias
-- Actually let's just make sure Match.java maps correctly.

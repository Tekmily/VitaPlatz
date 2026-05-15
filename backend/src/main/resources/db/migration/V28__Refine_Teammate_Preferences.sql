-- V28__Refine_Teammate_Preferences.sql

-- Add preferred_sport field to users for easier main branch lookup
ALTER TABLE users ADD COLUMN IF NOT EXISTS preferred_sport VARCHAR(50);

-- Make sure teammate_preferences is robust
ALTER TABLE teammate_preferences ADD COLUMN IF NOT EXISTS searching_for_teammates BOOLEAN DEFAULT false;

-- Add index
CREATE INDEX IF NOT EXISTS idx_users_preferred_sport ON users(preferred_sport);

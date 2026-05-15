-- V26__Enhance_Teammate_System.sql

-- Add teammate search support to users
ALTER TABLE users ADD COLUMN IF NOT EXISTS searching_for_teammates BOOLEAN DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS searching_until TIMESTAMP WITH TIME ZONE;

-- Create teammate_preferences table
CREATE TABLE IF NOT EXISTS teammate_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    branch_id VARCHAR(50) NOT NULL,
    skill_level VARCHAR(50),
    preferred_gender VARCHAR(20),
    preferred_age_range VARCHAR(20),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_teammate_search ON users(searching_for_teammates, preferred_sport) WHERE searching_for_teammates = true;
CREATE INDEX IF NOT EXISTS idx_pref_branch ON teammate_preferences(branch_id, skill_level);

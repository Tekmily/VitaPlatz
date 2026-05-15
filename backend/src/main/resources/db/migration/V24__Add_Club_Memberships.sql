-- V24__Add_Club_Memberships.sql

CREATE TABLE club_memberships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    role VARCHAR(50), -- e.g., 'PLAYER', 'COACH', 'MANAGER'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, club_id)
);

ALTER TABLE clubs ADD COLUMN is_private BOOLEAN DEFAULT FALSE NOT NULL;

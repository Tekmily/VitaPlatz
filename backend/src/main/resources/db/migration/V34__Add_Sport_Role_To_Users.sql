-- V34__Add_Sport_Role_To_Users.sql
ALTER TABLE users ADD COLUMN IF NOT EXISTS sport_role VARCHAR(100);

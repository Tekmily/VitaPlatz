-- V25__Update_Post_Algorithm_Fields.sql
ALTER TABLE posts ADD COLUMN IF NOT EXISTS post_type VARCHAR(50) DEFAULT 'post';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS visibility VARCHAR(50) DEFAULT 'public';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS expires_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS poll_options TEXT;

-- Update existing records to default values
UPDATE posts SET post_type = 'post' WHERE post_type IS NULL;
UPDATE posts SET visibility = 'public' WHERE visibility IS NULL;

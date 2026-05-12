-- Add fields for edited and parent_id to post_comments
ALTER TABLE post_comments
ADD COLUMN IF NOT EXISTS is_edited BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS edited_at TIMESTAMP,
ADD COLUMN IF NOT EXISTS parent_id UUID REFERENCES post_comments(id);

-- Optional: Create an index on parent_id for faster reply lookups
CREATE INDEX IF NOT EXISTS idx_post_comments_parent_id ON post_comments(parent_id);

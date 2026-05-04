-- Add membership tier and payment status to users table
ALTER TABLE users ADD COLUMN membership_tier VARCHAR(50) DEFAULT 'Standart';
ALTER TABLE users ADD COLUMN payment_status VARCHAR(50) DEFAULT 'FREE';

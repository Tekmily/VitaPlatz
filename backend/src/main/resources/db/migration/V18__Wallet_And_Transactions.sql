-- V18__Wallet_And_Transactions.sql

ALTER TABLE users ADD COLUMN vtcoin_balance DOUBLE PRECISION DEFAULT 0.0;

CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    amount DOUBLE PRECISION NOT NULL, -- positive for deposit/earning, negative for deduction
    description TEXT,
    type VARCHAR(50) NOT NULL, -- e.g., 'DEPOSIT', 'WITHDRAWAL', 'BOOKING', 'REWARD'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_user ON transactions(user_id);

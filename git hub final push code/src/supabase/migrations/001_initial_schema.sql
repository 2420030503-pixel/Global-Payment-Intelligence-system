-- GPIS India Database Schema
-- Initial Migration

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Transactions Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_id TEXT UNIQUE NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    currency TEXT DEFAULT 'INR',
    merchant_name TEXT NOT NULL,
    customer_email TEXT,
    customer_phone TEXT,
    status TEXT NOT NULL CHECK (status IN ('completed', 'pending', 'failed', 'warning')),
    gateway_name TEXT NOT NULL,
    gateway_auth_code TEXT,
    gateway_timestamp TIMESTAMPTZ,
    bank_name TEXT,
    bank_settlement_id TEXT,
    bank_timestamp TIMESTAMPTZ,
    upi_ref TEXT,
    npci_timestamp TIMESTAMPTZ,
    fraud_score INTEGER CHECK (fraud_score >= 0 AND fraud_score <= 100),
    total_duration INTEGER, -- in seconds
    mismatch_count INTEGER DEFAULT 0,
    error_code TEXT,
    error_message TEXT,
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payment Stages Table
CREATE TABLE payment_stages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
    stage_number INTEGER NOT NULL,
    stage_name TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('completed', 'pending', 'failed', 'warning')),
    details TEXT,
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    duration INTEGER, -- in milliseconds
    error_code TEXT,
    error_message TEXT,
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alerts Table
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_id UUID REFERENCES transactions(id) ON DELETE SET NULL,
    severity TEXT NOT NULL CHECK (severity IN ('critical', 'warning', 'info')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    is_resolved BOOLEAN DEFAULT FALSE,
    resolved_by TEXT,
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Merchant Risk Scores Table
CREATE TABLE merchant_risk_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_name TEXT UNIQUE NOT NULL,
    risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
    trend TEXT CHECK (trend IN ('stable', 'improving', 'declining', 'critical')),
    total_transactions INTEGER DEFAULT 0,
    failed_transactions INTEGER DEFAULT 0,
    success_rate DECIMAL(5, 2),
    last_calculated TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gateway Performance Table
CREATE TABLE gateway_performance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    gateway_name TEXT UNIQUE NOT NULL,
    success_rate DECIMAL(5, 2),
    average_latency INTEGER, -- in milliseconds
    total_volume INTEGER DEFAULT 0,
    last_24h_volume INTEGER DEFAULT 0,
    uptime_percentage DECIMAL(5, 2),
    last_updated TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Root Causes Table
CREATE TABLE failure_root_causes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cause_name TEXT UNIQUE NOT NULL,
    total_count INTEGER DEFAULT 0,
    total_impact_amount DECIMAL(12, 2) DEFAULT 0,
    average_time INTEGER, -- in seconds
    last_occurrence TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- API Keys Table
CREATE TABLE api_keys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key_name TEXT NOT NULL,
    key_value TEXT NOT NULL,
    provider TEXT NOT NULL, -- 'razorpay', 'paytm', 'phonepe', etc.
    is_active BOOLEAN DEFAULT TRUE,
    environment TEXT DEFAULT 'sandbox' CHECK (environment IN ('sandbox', 'production')),
    last_used TIMESTAMPTZ,
    created_by TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Activity Log Table
CREATE TABLE user_activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    action TEXT NOT NULL,
    details TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Indexes for Performance
CREATE INDEX idx_transactions_transaction_id ON transactions(transaction_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX idx_transactions_merchant ON transactions(merchant_name);
CREATE INDEX idx_payment_stages_transaction_id ON payment_stages(transaction_id);
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_alerts_is_read ON alerts(is_read);
CREATE INDEX idx_alerts_created_at ON alerts(created_at DESC);
CREATE INDEX idx_merchant_risk_scores_merchant ON merchant_risk_scores(merchant_name);
CREATE INDEX idx_gateway_performance_gateway ON gateway_performance(gateway_name);

-- Create Updated_at Trigger Function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply Updated_at Triggers
CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_merchant_risk_scores_updated_at BEFORE UPDATE ON merchant_risk_scores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_failure_root_causes_updated_at BEFORE UPDATE ON failure_root_causes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_api_keys_updated_at BEFORE UPDATE ON api_keys
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create Views for Common Queries
CREATE VIEW transaction_summary AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_transactions,
    COUNT(*) FILTER (WHERE status = 'completed') as completed,
    COUNT(*) FILTER (WHERE status = 'failed') as failed,
    COUNT(*) FILTER (WHERE status = 'pending') as pending,
    COUNT(*) FILTER (WHERE status = 'warning') as warnings,
    SUM(amount) as total_amount,
    AVG(total_duration) as avg_duration
FROM transactions
GROUP BY DATE(created_at)
ORDER BY date DESC;

CREATE VIEW active_alerts AS
SELECT * FROM alerts 
WHERE is_read = FALSE AND is_resolved = FALSE
ORDER BY created_at DESC;

-- Grant Permissions (for authenticated users)
-- Note: In production, you'd set up Row Level Security (RLS) policies

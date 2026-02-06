-- GPIS India - Seed Data
-- This file populates the database with realistic dummy data

-- Clear existing data (for development only)
TRUNCATE TABLE payment_stages, alerts, user_activity_log CASCADE;
TRUNCATE TABLE transactions CASCADE;
TRUNCATE TABLE merchant_risk_scores, gateway_performance, failure_root_causes, api_keys CASCADE;

-- Insert Transactions
INSERT INTO transactions (transaction_id, amount, merchant_name, customer_email, customer_phone, status, gateway_name, gateway_auth_code, gateway_timestamp, bank_name, bank_settlement_id, bank_timestamp, upi_ref, npci_timestamp, fraud_score, total_duration, mismatch_count, created_at) VALUES
('TXN-2024-891234', 124500.00, 'Flipkart India', 'customer1@example.com', '+91 98765 43210', 'completed', 'Razorpay', 'A12B34', NOW() - INTERVAL '47 seconds', 'HDFC Bank', 'STL-789456', NOW() - INTERVAL '32 seconds', '402312345678', NOW() - INTERVAL '15 seconds', 12, 47, 0, NOW() - INTERVAL '47 seconds'),
('TXN-2024-891235', 89250.00, 'Amazon Pay', 'customer2@example.com', '+91 98765 43211', 'warning', 'Paytm', 'P78X91', NOW() - INTERVAL '5 minutes', 'ICICI Bank', 'STL-445566', NOW() - INTERVAL '4 minutes', NULL, NULL, 45, 135, 1, NOW() - INTERVAL '5 minutes'),
('TXN-2024-891236', 210000.00, 'Paytm Business', 'corporate@example.com', '+91 98765 43212', 'failed', 'Cashfree', 'CF2398', NOW() - INTERVAL '15 minutes', 'SBI Bank', NULL, NULL, NULL, NULL, 8, 342, 2, NOW() - INTERVAL '15 minutes'),
('TXN-2024-891237', 45625.00, 'Razorpay Merchant', 'customer4@example.com', '+91 98765 43213', 'pending', 'Razorpay', 'RZ9876', NOW() - INTERVAL '2 minutes', 'Axis Bank', 'STL-998877', NOW() - INTERVAL '1 minute', NULL, NULL, 18, NULL, 0, NOW() - INTERVAL '2 minutes'),
('TXN-2024-891238', 156780.00, 'Myntra Fashion', 'customer5@example.com', '+91 98765 43214', 'completed', 'PhonePe', 'PP4567', NOW() - INTERVAL '1 hour', 'HDFC Bank', 'STL-223344', NOW() - INTERVAL '55 minutes', '402312345679', NOW() - INTERVAL '50 minutes', 25, 52, 0, NOW() - INTERVAL '1 hour'),
('TXN-2024-891239', 78900.00, 'Swiggy Food', 'customer6@example.com', '+91 98765 43215', 'completed', 'Razorpay', 'RZ7890', NOW() - INTERVAL '2 hours', 'ICICI Bank', 'STL-556677', NOW() - INTERVAL '1 hour 58 minutes', '402312345680', NOW() - INTERVAL '1 hour 55 minutes', 15, 45, 0, NOW() - INTERVAL '2 hours'),
('TXN-2024-891240', 234500.00, 'BigBasket Groceries', 'customer7@example.com', '+91 98765 43216', 'warning', 'Paytm', 'PT3456', NOW() - INTERVAL '3 hours', 'Axis Bank', 'STL-667788', NOW() - INTERVAL '2 hours 55 minutes', NULL, NULL, 38, 180, 1, NOW() - INTERVAL '3 hours'),
('TXN-2024-891241', 92340.00, 'Zomato Dining', 'customer8@example.com', '+91 98765 43217', 'failed', 'PhonePe', 'PP8901', NOW() - INTERVAL '4 hours', 'SBI Bank', NULL, NULL, NULL, NULL, 52, 240, 2, NOW() - INTERVAL '4 hours');

-- Insert Payment Stages for TXN-2024-891234 (Completed)
INSERT INTO payment_stages (transaction_id, stage_number, stage_name, status, details, timestamp, duration) VALUES
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891234'), 1, 'Order Initiated', 'completed', 'Customer checkout completed via UPI. Order ID: ORD-456789', NOW() - INTERVAL '47 seconds', 2000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891234'), 2, 'Gateway Processing', 'completed', 'Razorpay Gateway: Authorization successful. Auth Code: A12B34', NOW() - INTERVAL '45 seconds', 2000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891234'), 3, 'Fraud Check', 'completed', 'Risk score: 12/100 (Low). All validation rules passed', NOW() - INTERVAL '43 seconds', 2000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891234'), 4, 'Bank Settlement', 'completed', 'HDFC Bank confirmation received. Settlement ID: STL-789456', NOW() - INTERVAL '32 seconds', 9000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891234'), 5, 'UPI Reconciliation', 'completed', 'NPCI confirmation received. UPI Ref: 402312345678', NOW() - INTERVAL '15 seconds', 2000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891234'), 6, 'Final Reconciliation', 'completed', 'All touchpoints matched. No discrepancies detected', NOW() - INTERVAL '1 second', 15000);

-- Insert Payment Stages for TXN-2024-891235 (Warning)
INSERT INTO payment_stages (transaction_id, stage_number, stage_name, status, details, timestamp, duration) VALUES
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891235'), 1, 'Order Initiated', 'completed', 'Customer checkout via Credit Card. Order ID: ORD-998877', NOW() - INTERVAL '5 minutes', 3000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891235'), 2, 'Gateway Processing', 'completed', 'Paytm Gateway: Authorization successful. Auth Code: P78X91', NOW() - INTERVAL '4 minutes 57 seconds', 3000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891235'), 3, 'Fraud Check', 'warning', 'Risk score: 45/100 (Medium). Additional verification required', NOW() - INTERVAL '4 minutes 49 seconds', 7000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891235'), 4, 'Bank Settlement', 'completed', 'ICICI Bank confirmation delayed but received. Settlement ID: STL-445566', NOW() - INTERVAL '4 minutes 15 seconds', 34000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891235'), 5, 'Amount Verification', 'warning', 'Minor discrepancy: Gateway ₹89,250 vs Bank ₹89,245 (₹5 diff)', NOW() - INTERVAL '3 minutes 30 seconds', 45000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891235'), 6, 'Reconciliation', 'pending', 'Awaiting manual review for amount mismatch resolution', NOW() - INTERVAL '2 minutes 45 seconds', NULL);

-- Insert Payment Stages for TXN-2024-891236 (Failed)
INSERT INTO payment_stages (transaction_id, stage_number, stage_name, status, details, timestamp, duration) VALUES
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 1, 'Order Initiated', 'completed', 'Corporate payment via Net Banking. Order ID: ORD-334455', NOW() - INTERVAL '15 minutes', 3000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 2, 'Gateway Processing', 'completed', 'Cashfree Gateway: Authorization initiated. Auth Code: CF2398', NOW() - INTERVAL '14 minutes 57 seconds', 3000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 3, 'Fraud Check', 'completed', 'Risk score: 8/100 (Low). Corporate account verified', NOW() - INTERVAL '14 minutes 50 seconds', 7000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 4, 'Bank Settlement', 'failed', 'SBI Bank timeout - No settlement confirmation received', NOW() - INTERVAL '11 minutes 37 seconds', 213000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 5, 'Retry Attempt', 'failed', 'Gateway retry failed - Bank API unresponsive', NOW() - INTERVAL '10 minutes 10 seconds', 87000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 6, 'Transaction Failed', 'failed', 'Payment reversed - Customer notified. Amount refunded', NOW() - INTERVAL '9 minutes 28 seconds', 42000);

-- Insert Payment Stages for TXN-2024-891237 (Pending)
INSERT INTO payment_stages (transaction_id, stage_number, stage_name, status, details, timestamp, duration) VALUES
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891237'), 1, 'Order Initiated', 'completed', 'Customer checkout via PhonePe UPI. Order ID: ORD-778899', NOW() - INTERVAL '2 minutes', 3000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891237'), 2, 'Gateway Processing', 'completed', 'Razorpay Gateway: Processing payment. Auth Code: RZ9876', NOW() - INTERVAL '1 minute 57 seconds', 3000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891237'), 3, 'Fraud Check', 'completed', 'Risk score: 18/100 (Low). Standard checks passed', NOW() - INTERVAL '1 minute 53 seconds', 4000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891237'), 4, 'Bank Settlement', 'completed', 'Axis Bank processing settlement. Awaiting final confirmation', NOW() - INTERVAL '1 minute 40 seconds', 13000),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891237'), 5, 'UPI Reconciliation', 'pending', 'Awaiting NPCI confirmation for UPI transaction', NOW() - INTERVAL '1 minute 25 seconds', NULL),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891237'), 6, 'Final Reconciliation', 'pending', 'Waiting for all confirmations to complete reconciliation', NULL, NULL);

-- Insert Alerts
INSERT INTO alerts (transaction_id, severity, title, description, is_read, created_at) VALUES
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891248'), 'critical', 'Settlement Mismatch Detected', 'Razorpay reported success but HDFC settlement not received after 5 minutes', FALSE, NOW() - INTERVAL '2 minutes'),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891247'), 'warning', 'Unusual Retry Pattern', 'Transaction retried 4 times across Paytm and PhonePe gateways', FALSE, NOW() - INTERVAL '5 minutes'),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891246'), 'info', 'UPI Transaction Delay', 'NPCI confirmation pending for UPI transaction beyond normal time', FALSE, NOW() - INTERVAL '8 minutes'),
((SELECT id FROM transactions WHERE transaction_id = 'TXN-2024-891236'), 'critical', 'Reconciliation Failure', 'Amount mismatch between gateway (₹1,00,000) and bank settlement (₹99,800)', TRUE, NOW() - INTERVAL '12 minutes'),
(NULL, 'warning', 'High Failure Rate Detected', 'Paytm gateway showing 15% failure rate in last hour', FALSE, NOW() - INTERVAL '20 minutes'),
(NULL, 'info', 'System Maintenance Scheduled', 'Scheduled maintenance for analytics engine on Jan 25, 2024', TRUE, NOW() - INTERVAL '1 hour');

-- Insert Merchant Risk Scores
INSERT INTO merchant_risk_scores (merchant_name, risk_score, trend, total_transactions, failed_transactions, success_rate, last_calculated) VALUES
('Flipkart India', 87, 'stable', 1247, 25, 98.00, NOW()),
('Amazon Pay', 45, 'improving', 892, 45, 94.95, NOW()),
('Paytm Business', 92, 'declining', 2134, 18, 99.16, NOW()),
('Razorpay Merchant', 23, 'critical', 456, 98, 78.51, NOW()),
('PhonePe Merchant', 78, 'stable', 1689, 42, 97.51, NOW()),
('Myntra Fashion', 85, 'stable', 1045, 28, 97.32, NOW()),
('Swiggy Food', 91, 'improving', 3421, 45, 98.68, NOW()),
('Zomato Dining', 73, 'stable', 2876, 67, 97.67, NOW());

-- Insert Gateway Performance
INSERT INTO gateway_performance (gateway_name, success_rate, average_latency, total_volume, last_24h_volume, uptime_percentage, last_updated) VALUES
('Razorpay', 98.7, 245, 1245678, 45678, 99.95, NOW()),
('Paytm', 97.2, 412, 987654, 32145, 99.82, NOW()),
('PhonePe', 96.8, 356, 876543, 28934, 99.75, NOW()),
('Cashfree', 99.1, 189, 1456789, 51234, 99.98, NOW()),
('Instamojo', 95.4, 523, 234567, 8765, 99.45, NOW());

-- Insert Failure Root Causes
INSERT INTO failure_root_causes (cause_name, total_count, total_impact_amount, average_time, last_occurrence) VALUES
('UPI Timeout', 342, 4520000.00, 8.2, NOW() - INTERVAL '15 minutes'),
('Insufficient Balance', 289, 1245000.00, 2.1, NOW() - INTERVAL '25 minutes'),
('Card Declined', 256, 1890000.00, 3.4, NOW() - INTERVAL '35 minutes'),
('Gateway Error', 178, 6780000.00, 12.5, NOW() - INTERVAL '45 minutes'),
('NPCI Downtime', 145, 8920000.00, 4.7, NOW() - INTERVAL '1 hour'),
('Invalid VPA', 123, 834000.00, 1.8, NOW() - INTERVAL '2 hours'),
('Network Error', 98, 2340000.00, 6.3, NOW() - INTERVAL '3 hours'),
('Bank API Failure', 87, 4560000.00, 15.2, NOW() - INTERVAL '4 hours');

-- Insert API Keys (Sample - These would be encrypted in production)
INSERT INTO api_keys (key_name, key_value, provider, is_active, environment, created_by, created_at) VALUES
('Razorpay Test Key', 'rzp_test_1234567890abcdef', 'Razorpay', TRUE, 'sandbox', 'admin@gpis.in', NOW()),
('Razorpay Live Key', 'rzp_live_abcdef1234567890', 'Razorpay', FALSE, 'production', 'admin@gpis.in', NOW()),
('Paytm Merchant ID', 'PAYTM_MID_12345', 'Paytm', TRUE, 'sandbox', 'admin@gpis.in', NOW()),
('Paytm Merchant Key', 'PAYTM_KEY_abcdef', 'Paytm', TRUE, 'sandbox', 'admin@gpis.in', NOW()),
('PhonePe App ID', 'PHONEPE_APP_12345', 'PhonePe', TRUE, 'sandbox', 'admin@gpis.in', NOW()),
('Cashfree App ID', 'CF_APP_12345', 'Cashfree', TRUE, 'sandbox', 'admin@gpis.in', NOW()),
('NPCI API Key', 'NPCI_KEY_xyz789', 'NPCI', FALSE, 'production', 'admin@gpis.in', NOW());

-- Insert User Activity Log
INSERT INTO user_activity_log (user_email, action, details, created_at) VALUES
('admin@gpis.in', 'Reviewed high-risk transaction', 'TXN-2024-891248', NOW() - INTERVAL '2 hours'),
('admin@gpis.in', 'Generated monthly reconciliation report', 'Report ID: RPT-2024-001', NOW() - INTERVAL '5 hours'),
('admin@gpis.in', 'Updated gateway configuration', 'Changed Razorpay timeout to 30s', NOW() - INTERVAL '1 day'),
('admin@gpis.in', 'Approved new merchant onboarding', 'Merchant: TechStore India', NOW() - INTERVAL '2 days'),
('admin@gpis.in', 'Modified fraud detection rules', 'Increased threshold to 50', NOW() - INTERVAL '3 days'),
('admin@gpis.in', 'Resolved alert', 'Alert ID: Settlement mismatch for TXN-891245', NOW() - INTERVAL '4 days'),
('admin@gpis.in', 'Exported analytics report', 'Date range: Jan 1-15, 2024', NOW() - INTERVAL '5 days');

-- Add some more transactions for better analytics
INSERT INTO transactions (transaction_id, amount, merchant_name, customer_email, status, gateway_name, bank_name, fraud_score, total_duration, mismatch_count, created_at) VALUES
('TXN-2024-891242', 56780.00, 'Flipkart India', 'cust9@example.com', 'completed', 'Razorpay', 'HDFC Bank', 10, 48, 0, NOW() - INTERVAL '5 hours'),
('TXN-2024-891243', 123450.00, 'Amazon Pay', 'cust10@example.com', 'completed', 'Paytm', 'ICICI Bank', 20, 52, 0, NOW() - INTERVAL '6 hours'),
('TXN-2024-891244', 234560.00, 'PhonePe Merchant', 'cust11@example.com', 'warning', 'PhonePe', 'Axis Bank', 42, 156, 1, NOW() - INTERVAL '7 hours'),
('TXN-2024-891245', 345670.00, 'Myntra Fashion', 'cust12@example.com', 'completed', 'Cashfree', 'HDFC Bank', 15, 45, 0, NOW() - INTERVAL '8 hours'),
('TXN-2024-891246', 98760.00, 'Swiggy Food', 'cust13@example.com', 'failed', 'Razorpay', 'SBI Bank', 65, 320, 2, NOW() - INTERVAL '9 hours'),
('TXN-2024-891247', 76540.00, 'Zomato Dining', 'cust14@example.com', 'completed', 'Paytm', 'ICICI Bank', 12, 49, 0, NOW() - INTERVAL '10 hours'),
('TXN-2024-891248', 198760.00, 'BigBasket Groceries', 'cust15@example.com', 'pending', 'PhonePe', 'Axis Bank', 28, NULL, 0, NOW() - INTERVAL '11 hours');

-- Verify data insertion
SELECT 'Transactions inserted:' as info, COUNT(*) as count FROM transactions;
SELECT 'Payment stages inserted:' as info, COUNT(*) as count FROM payment_stages;
SELECT 'Alerts inserted:' as info, COUNT(*) as count FROM alerts;
SELECT 'Merchant risk scores inserted:' as info, COUNT(*) as count FROM merchant_risk_scores;
SELECT 'Gateway performance records inserted:' as info, COUNT(*) as count FROM gateway_performance;
SELECT 'Failure root causes inserted:' as info, COUNT(*) as count FROM failure_root_causes;
SELECT 'API keys inserted:' as info, COUNT(*) as count FROM api_keys;
SELECT 'User activity logs inserted:' as info, COUNT(*) as count FROM user_activity_log;

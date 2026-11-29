-- ====================================================================
-- JOBNEST PHASE 10: SEED DATA FOR PRODUCTION / DEV TESTING
-- File: infrastructure/database/seed.sql
-- ====================================================================

-- 1. SUBSCRIPTION PLANS
INSERT INTO subscription_plans (id, name, monthly_price, yearly_price, active_job_limit, free_hiring_credits_per_month, entitlements, is_active)
VALUES
('free', 'Free Forever', 0.00, 0.00, 1, 10, '{"canPublishUrgent": false, "canAccessAiShortlist": false, "canExportApplicants": false, "hasDedicatedSupport": false}'::jsonb, true),
('starter', 'Starter', 499.00, 4990.00, 5, 50, '{"canPublishUrgent": true, "canAccessAiShortlist": true, "canExportApplicants": false, "hasDedicatedSupport": false}'::jsonb, true),
('pro', 'Pro Business', 1499.00, 14990.00, 15, 200, '{"canPublishUrgent": true, "canAccessAiShortlist": true, "canExportApplicants": true, "hasDedicatedSupport": true}'::jsonb, true),
('enterprise', 'Enterprise Custom', 4999.00, 49990.00, 999, 1000, '{"canPublishUrgent": true, "canAccessAiShortlist": true, "canExportApplicants": true, "hasDedicatedSupport": true}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
name = EXCLUDED.name,
monthly_price = EXCLUDED.monthly_price,
yearly_price = EXCLUDED.yearly_price,
active_job_limit = EXCLUDED.active_job_limit,
entitlements = EXCLUDED.entitlements;

-- 2. COUPONS
INSERT INTO coupons (id, code, discount_type, discount_value, min_order_amount, expires_at, usage_limit, times_used, is_active)
VALUES
(gen_random_uuid(), 'JOBNEST50', 'PERCENTAGE', 50.00, 399.00, '2027-12-31', 500, 12, true),
(gen_random_uuid(), 'WELCOME200', 'FIXED', 200.00, 499.00, '2027-12-31', 1000, 34, true),
(gen_random_uuid(), 'TAMILNADU10', 'PERCENTAGE', 10.00, 199.00, '2027-12-31', 2000, 5, true)
ON CONFLICT (code) DO NOTHING;

-- 3. CORE USERS
INSERT INTO users (id, mobile, email, full_name, avatar_url, phone_verified_at, email_verified_at, account_status)
VALUES
('11111111-1111-1111-1111-111111111111', '+919876543210', 'sanjay@example.com', 'Sanjay Kumar', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80', NOW(), NOW(), 'ACTIVE'),
('22222222-2222-2222-2222-222222222222', '+919876543211', 'priya@example.com', 'Priya Raman', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', NOW(), NOW(), 'ACTIVE'),
('33333333-3333-3333-3333-333333333333', '+919876543212', 'arun.owner@example.com', 'Arun Kumar', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80', NOW(), NOW(), 'ACTIVE'),
('44444444-4444-4444-4444-444444444444', '+919876543213', 'kavitha.owner@example.com', 'Kavitha S', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', NOW(), NOW(), 'ACTIVE'),
('55555555-5555-5555-5555-555555555555', '+919876543299', 'admin@jobnest.in', 'System Admin', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80', NOW(), NOW(), 'ACTIVE')
ON CONFLICT (mobile) DO NOTHING;

-- 4. ROLES
INSERT INTO user_roles (user_id, role, is_primary)
VALUES
('11111111-1111-1111-1111-111111111111', 'WORKER', true),
('22222222-2222-2222-2222-222222222222', 'WORKER', true),
('33333333-3333-3333-3333-333333333333', 'OWNER', true),
('44444444-4444-4444-4444-444444444444', 'OWNER', true),
('55555555-5555-5555-5555-555555555555', 'ADMIN', true)
ON CONFLICT (user_id, role) DO NOTHING;

-- 5. ADMIN USERS
INSERT INTO admin_users (user_id, admin_role, is_active)
VALUES
('55555555-5555-5555-5555-555555555555', 'SUPER_ADMIN', true)
ON CONFLICT (user_id) DO NOTHING;

-- 6. BUSINESSES
INSERT INTO businesses (id, owner_user_id, business_name, legal_business_name, business_type, business_category, description, phone, email, website, employee_count, verification_status)
VALUES
('bbbbbbbb-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'GreenBite Restaurant & Cafe', 'GreenBite Food Ventures Pvt Ltd', 'Private Limited', 'Restaurant & Cafe', 'Premium vegetarian fine dining and evening snacks counter in Rasipuram.', '+919876543212', 'contact@greenbite.in', 'https://greenbite.in', '10-25', 'VERIFIED'),
('bbbbbbbb-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 'Sri Venkateswara Supermarket', 'Sri Venkateswara Retail Traders', 'Partnership', 'Supermarket & Retail', 'High-volume departmental store and grocery supermarket with barcode billing desks.', '+919876543213', 'store@svsupermarket.com', 'https://svsupermarket.com', '25-50', 'VERIFIED')
ON CONFLICT (id) DO NOTHING;

-- 7. BUSINESS LOCATIONS (POSTGIS POINT: Longitude, Latitude)
INSERT INTO business_locations (id, business_id, branch_name, address, city, district, state, pincode, latitude, longitude, geom, is_primary)
VALUES
(gen_random_uuid(), 'bbbbbbbb-1111-1111-1111-111111111111', 'Main Branch', '12 Old Bus Stand Road', 'Rasipuram', 'Namakkal', 'Tamil Nadu', '637408', 11.4589, 78.1882, ST_SetSRID(ST_MakePoint(78.1882, 11.4589), 4326), true),
(gen_random_uuid(), 'bbbbbbbb-2222-2222-2222-222222222222', 'Central Bazaar', '45 Bazaar Street', 'Rasipuram', 'Namakkal', 'Tamil Nadu', '637408', 11.4601, 78.1895, ST_SetSRID(ST_MakePoint(78.1895, 11.4601), 4326), true)
ON CONFLICT DO NOTHING;

-- 8. BUSINESS SUBSCRIPTIONS
INSERT INTO business_subscriptions (id, business_id, plan_id, billing_cycle, status, start_date, end_date, renewal_date)
VALUES
(gen_random_uuid(), 'bbbbbbbb-1111-1111-1111-111111111111', 'starter', 'MONTHLY', 'ACTIVE', '2026-11-01', '2026-12-01', '2026-12-01'),
(gen_random_uuid(), 'bbbbbbbb-2222-2222-2222-222222222222', 'pro', 'MONTHLY', 'ACTIVE', '2026-11-15', '2026-12-15', '2026-12-15')
ON CONFLICT DO NOTHING;

-- 9. CREDIT WALLETS
INSERT INTO credit_wallets (id, business_id, available_credits)
VALUES
(gen_random_uuid(), 'bbbbbbbb-1111-1111-1111-111111111111', 75),
(gen_random_uuid(), 'bbbbbbbb-2222-2222-2222-222222222222', 200)
ON CONFLICT (business_id) DO NOTHING;

-- 10. SAMPLE JOBS WITH POSTGIS GEOMETRY
INSERT INTO jobs (id, business_id, created_by, title, description, category_id, role, posting_mode, employment_type, vacancies, salary_type, salary_amount, salary_min, salary_max, currency, payment_frequency, education_requirement, experience_requirement, working_days, start_time, end_time, work_mode, urgent_hiring, moderation_status, publication_status, applicant_count)
VALUES
('jjjjjjjj-1111-1111-1111-111111111111', 'bbbbbbbb-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Cafe Counter Service & Barista', 'Assisting with beverage orders, cashier register and parcel packaging during evening shifts.', 'RESTAURANT', 'Counter Assistant', 'QUICK', 'PART_TIME', 2, 'FIXED', 350.00, 350.00, 350.00, 'INR', 'DAILY', 'School / College Student', 0.0, ARRAY['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], '17:00', '22:00', 'ON_SITE', true, 'APPROVED', 'ACTIVE', 3),
('jjjjjjjj-2222-2222-2222-222222222222', 'bbbbbbbb-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 'Supermarket Cashier & Billing Clerk', 'Operating barcode scanners and POS machines. Handling customer billing and receipts.', 'SUPERMARKET', 'Billing Cashier', 'ADVANCED', 'FULL_TIME', 3, 'RANGE', NULL, 14000.00, 18000.00, 'INR', 'MONTHLY', 'Graduate / Diploma', 1.0, ARRAY['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], '09:00', '18:00', 'ON_SITE', false, 'APPROVED', 'ACTIVE', 5)
ON CONFLICT (id) DO NOTHING;

-- 11. JOB LOCATIONS WITH POSTGIS GEOMETRY
INSERT INTO job_locations (id, job_id, address, city, district, state, pincode, latitude, longitude, geom)
VALUES
(gen_random_uuid(), 'jjjjjjjj-1111-1111-1111-111111111111', '12 Old Bus Stand Road', 'Rasipuram', 'Namakkal', 'Tamil Nadu', '637408', 11.4589, 78.1882, ST_SetSRID(ST_MakePoint(78.1882, 11.4589), 4326)),
(gen_random_uuid(), 'jjjjjjjj-2222-2222-2222-222222222222', '45 Bazaar Street', 'Rasipuram', 'Namakkal', 'Tamil Nadu', '637408', 11.4601, 78.1895, ST_SetSRID(ST_MakePoint(78.1895, 11.4601), 4326))
ON CONFLICT DO NOTHING;

-- 12. JOB SKILLS
INSERT INTO job_skills (id, job_id, skill_name, is_required)
VALUES
(gen_random_uuid(), 'jjjjjjjj-1111-1111-1111-111111111111', 'Customer Greeting', true),
(gen_random_uuid(), 'jjjjjjjj-1111-1111-1111-111111111111', 'Basic Math', true),
(gen_random_uuid(), 'jjjjjjjj-2222-2222-2222-222222222222', 'POS Barcode Billing', true),
(gen_random_uuid(), 'jjjjjjjj-2222-2222-2222-222222222222', 'Inventory Counting', false)
ON CONFLICT (job_id, skill_name) DO NOTHING;

-- 13. AUDIT LOG
INSERT INTO audit_logs (id, actor_id, action, entity_type, entity_id, reason, details)
VALUES
(gen_random_uuid(), '55555555-5555-5555-5555-555555555555', 'PLATFORM_SEEDED', 'SYSTEM', 'INITIAL_MIGRATION', 'Initial system seeding completed with PostGIS verification', '{"status": "READY", "version": "1.0.0"}'::jsonb)
ON CONFLICT DO NOTHING;

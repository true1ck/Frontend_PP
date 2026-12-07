-- ============================================================================
-- PandaPath Website & CRM Schema for Supabase (dorznjnsnxgkklgaxgql)
-- Migrated from PP_Backend/database/contact_db.sql + migration_final_schema.sql
-- Safe for idempotent execution + direct anon INSERT via RLS + SECURITY DEFINER
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. ENUM TYPES (idempotent)
-- ============================================================================
DO $$ BEGIN
    CREATE TYPE lead_status AS ENUM (
        'new', 'contacted', 'qualified', 'proposal',
        'negotiation', 'won', 'lost', 'archived'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE lead_priority AS ENUM ('low', 'medium', 'high', 'urgent');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE lead_source AS ENUM (
        'website_contact', 'referral', 'social_media',
        'email_campaign', 'event', 'other'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE budget_range AS ENUM (
        'under-2k', '2k-5k', '5k-10k', '10k-30k', 'over-30k', 'custom'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE project_timeline AS ENUM (
        'asap', '1-3-months', '3-6-months', '6-12-months', 'flexible'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ============================================================================
-- 2. TABLES
-- ============================================================================
CREATE TABLE IF NOT EXISTS contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    phone VARCHAR(50),
    country_code VARCHAR(10),
    position VARCHAR(100),
    website VARCHAR(255),
    location VARCHAR(255),
    notes TEXT,
    tags TEXT[],
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    last_contacted_at TIMESTAMPTZ,
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT valid_phone CHECK (phone IS NULL OR phone ~ '^\d{7,15}$'),
    CONSTRAINT valid_country_code_contacts CHECK (country_code IS NULL OR country_code ~ '^\d{1,4}$')
);

CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,

    -- Contact Information
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    country_code VARCHAR(10),
    company VARCHAR(255),

    -- Project Details
    project_description TEXT NOT NULL,
    budget budget_range,
    custom_budget_amount VARCHAR(100),
    timeline project_timeline,

    -- Lead Management
    status lead_status DEFAULT 'new',
    priority lead_priority DEFAULT 'medium',
    source lead_source DEFAULT 'website_contact',
    assigned_to VARCHAR(255),

    -- Metadata
    ip_address INET,
    user_agent TEXT,
    referrer_url TEXT,
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),

    -- User Behavior & Engagement Data
    time_on_page INTEGER,
    form_fill_duration INTEGER,
    page_views INTEGER,
    scroll_depth INTEGER,
    form_abandonment_attempts INTEGER DEFAULT 0,
    session_id VARCHAR(255),
    visit_number INTEGER DEFAULT 1,
    previous_visits INTEGER DEFAULT 0,

    -- Device & Browser Information
    device_type VARCHAR(50),
    screen_resolution VARCHAR(50),
    browser_name VARCHAR(100),
    browser_version VARCHAR(50),
    operating_system VARCHAR(100),
    language VARCHAR(10),
    is_mobile BOOLEAN DEFAULT FALSE,
    is_tablet BOOLEAN DEFAULT FALSE,

    -- Geographic & Location Data
    country VARCHAR(100),
    region VARCHAR(100),
    city VARCHAR(100),
    timezone VARCHAR(50),
    currency VARCHAR(10),

    -- Marketing & Attribution Data
    landing_page TEXT,
    entry_point VARCHAR(50),
    campaign_id VARCHAR(100),
    ad_group VARCHAR(255),
    keyword VARCHAR(255),
    gclid VARCHAR(255),
    fbclid VARCHAR(255),
    session_start_time TIMESTAMPTZ,

    -- Lead Quality Indicators
    project_type VARCHAR(100),
    industry VARCHAR(100),
    company_size VARCHAR(50),
    decision_maker BOOLEAN,
    urgency VARCHAR(20),
    estimated_value DECIMAL(12,2),

    -- Project Context
    project_category VARCHAR(100),
    tech_stack TEXT[],
    team_size INTEGER,
    has_existing_system BOOLEAN,
    integration_requirements TEXT[],
    compliance_needs TEXT[],

    -- Communication Preferences
    preferred_contact_method VARCHAR(50),
    preferred_contact_time VARCHAR(50),
    communication_language VARCHAR(10),
    newsletter_opt_in BOOLEAN DEFAULT FALSE,
    project_updates_opt_in BOOLEAN DEFAULT FALSE,

    -- Business Context
    business_stage VARCHAR(50),
    funding_stage VARCHAR(50),
    annual_revenue VARCHAR(100),
    competitors TEXT[],
    pain_points TEXT[],

    -- Internal Notes
    internal_notes TEXT,
    follow_up_date TIMESTAMPTZ,

    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    contacted_at TIMESTAMPTZ,
    converted_at TIMESTAMPTZ,

    -- Constraints
    CONSTRAINT min_project_description CHECK (char_length(project_description) >= 20),
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT valid_phone_leads CHECK (phone ~ '^\d{7,15}$' AND char_length(phone) >= 7 AND char_length(phone) <= 15),
    CONSTRAINT valid_country_code CHECK (country_code IS NULL OR country_code ~ '^\d{1,4}$')
);

CREATE TABLE IF NOT EXISTS lead_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL,
    description TEXT,
    performed_by VARCHAR(255),
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT valid_activity_type CHECK (activity_type IN (
        'email_sent', 'email_received', 'call_made', 'call_received',
        'meeting_scheduled', 'meeting_completed', 'note_added',
        'status_changed', 'priority_changed', 'file_attached'
    ))
);

CREATE TABLE IF NOT EXISTS career_subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    subscribed_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    source VARCHAR(100),
    preferences JSONB,
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- ============================================================================
-- 3. INDEXES
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_company ON contacts(company);
CREATE INDEX IF NOT EXISTS idx_contacts_phone ON contacts(phone) WHERE phone IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_contacts_country_code ON contacts(country_code) WHERE country_code IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_is_active ON contacts(is_active) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_contacts_tags ON contacts USING GIN(tags);

CREATE INDEX IF NOT EXISTS idx_leads_contact_id ON leads(contact_id);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_phone ON leads(phone);
CREATE INDEX IF NOT EXISTS idx_leads_country_code ON leads(country_code) WHERE country_code IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_priority ON leads(priority);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status_created ON leads(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_assigned_to ON leads(assigned_to) WHERE assigned_to IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_follow_up_date ON leads(follow_up_date) WHERE follow_up_date IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
CREATE INDEX IF NOT EXISTS idx_leads_utm_source ON leads(utm_source) WHERE utm_source IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_session_id ON leads(session_id) WHERE session_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_device_type ON leads(device_type) WHERE device_type IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_country ON leads(country) WHERE country IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_project_type ON leads(project_type) WHERE project_type IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_industry ON leads(industry) WHERE industry IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_campaign_id ON leads(campaign_id) WHERE campaign_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_landing_page ON leads(landing_page) WHERE landing_page IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_entry_point ON leads(entry_point) WHERE entry_point IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_company_size ON leads(company_size) WHERE company_size IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_urgency ON leads(urgency) WHERE urgency IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_project_category ON leads(project_category) WHERE project_category IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_tech_stack ON leads USING GIN(tech_stack) WHERE tech_stack IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_lead_activities_lead_id ON lead_activities(lead_id);
CREATE INDEX IF NOT EXISTS idx_lead_activities_created_at ON lead_activities(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_lead_activities_type ON lead_activities(activity_type);

CREATE INDEX IF NOT EXISTS idx_career_subscribers_email ON career_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_career_subscribers_is_active ON career_subscribers(is_active) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_career_subscribers_subscribed_at ON career_subscribers(subscribed_at DESC);

-- ============================================================================
-- 4. FUNCTIONS & TRIGGERS
-- ============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION sync_contact_from_lead()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.contacts (email, name, company, phone, country_code, updated_at, last_contacted_at)
    VALUES (NEW.email, NEW.name, NEW.company, NEW.phone, NEW.country_code, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    ON CONFLICT (email)
    DO UPDATE SET
        name = EXCLUDED.name,
        company = COALESCE(EXCLUDED.company, contacts.company),
        phone = COALESCE(EXCLUDED.phone, contacts.phone),
        country_code = COALESCE(EXCLUDED.country_code, contacts.country_code),
        updated_at = CURRENT_TIMESTAMP,
        last_contacted_at = CURRENT_TIMESTAMP;

    NEW.contact_id = (SELECT id FROM public.contacts WHERE email = NEW.email);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION log_lead_status_change()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO public.lead_activities (lead_id, activity_type, description, performed_by)
        VALUES (
            NEW.id,
            'status_changed',
            'Status changed from ' || OLD.status || ' to ' || NEW.status,
            NEW.assigned_to
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_contacts_updated_at ON contacts;
CREATE TRIGGER update_contacts_updated_at
    BEFORE UPDATE ON contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_leads_updated_at ON leads;
CREATE TRIGGER update_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS sync_contact_on_lead_insert ON leads;
CREATE TRIGGER sync_contact_on_lead_insert
    BEFORE INSERT ON leads
    FOR EACH ROW EXECUTE FUNCTION sync_contact_from_lead();

DROP TRIGGER IF EXISTS log_status_change ON leads;
CREATE TRIGGER log_status_change
    AFTER UPDATE ON leads
    FOR EACH ROW
    WHEN (OLD.status IS DISTINCT FROM NEW.status)
    EXECUTE FUNCTION log_lead_status_change();

-- ============================================================================
-- 5. REPORTING VIEWS (security_invoker so RLS applies safely)
-- ============================================================================
CREATE OR REPLACE VIEW active_leads_summary WITH (security_invoker = true) AS
SELECT
    l.id, l.name, l.email, l.company, l.status, l.priority,
    l.budget, l.timeline, l.created_at, l.follow_up_date,
    c.phone, c.location,
    (SELECT COUNT(*) FROM lead_activities la WHERE la.lead_id = l.id) AS activity_count,
    (SELECT MAX(created_at) FROM lead_activities la WHERE la.lead_id = l.id) AS last_activity_at
FROM leads l
LEFT JOIN contacts c ON l.contact_id = c.id
WHERE l.status NOT IN ('won', 'lost', 'archived')
ORDER BY
    CASE l.priority WHEN 'urgent' THEN 1 WHEN 'high' THEN 2 WHEN 'medium' THEN 3 WHEN 'low' THEN 4 END,
    l.created_at DESC;

CREATE OR REPLACE VIEW lead_statistics WITH (security_invoker = true) AS
SELECT
    status,
    COUNT(*) AS total_count,
    COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') AS last_30_days,
    COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') AS last_7_days,
    AVG(EXTRACT(EPOCH FROM (COALESCE(contacted_at, CURRENT_TIMESTAMP) - created_at)) / 3600) AS avg_hours_to_contact
FROM leads
GROUP BY status;

CREATE OR REPLACE VIEW lead_source_statistics WITH (security_invoker = true) AS
SELECT
    source,
    COUNT(*) AS total_leads,
    COUNT(*) FILTER (WHERE status = 'won') AS converted,
    ROUND(100.0 * COUNT(*) FILTER (WHERE status = 'won') / NULLIF(COUNT(*), 0), 2) AS conversion_rate
FROM leads
GROUP BY source
ORDER BY total_leads DESC;

-- ============================================================================
-- 6. ROW LEVEL SECURITY (Public write-only for contact & career forms)
-- ============================================================================
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_subscribers ENABLE ROW LEVEL SECURITY;

-- Allow website visitors (anon) to submit contact inquiries without reading existing leads
DROP POLICY IF EXISTS "Allow public lead submission" ON leads;
CREATE POLICY "Allow public lead submission"
    ON leads FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Allow website visitors (anon) to subscribe to career alerts
DROP POLICY IF EXISTS "Allow public career subscription" ON career_subscribers;
CREATE POLICY "Allow public career subscription"
    ON career_subscribers FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Allow signed-in admins (authenticated) full dashboard access (service_role bypasses RLS automatically)
DROP POLICY IF EXISTS "Authenticated read leads" ON leads;
CREATE POLICY "Authenticated read leads" ON leads FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage contacts" ON contacts;
CREATE POLICY "Authenticated manage contacts" ON contacts FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage activities" ON lead_activities;
CREATE POLICY "Authenticated manage activities" ON lead_activities FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage subscribers" ON career_subscribers;
CREATE POLICY "Authenticated manage subscribers" ON career_subscribers FOR ALL TO authenticated USING (true) WITH CHECK (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT INSERT ON TABLE leads TO anon;
GRANT INSERT ON TABLE career_subscribers TO anon;
GRANT ALL ON TABLE contacts, leads, lead_activities, career_subscribers TO authenticated, service_role;
GRANT SELECT ON active_leads_summary, lead_statistics, lead_source_statistics TO authenticated, service_role;

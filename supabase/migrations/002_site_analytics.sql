-- ============================================================================
-- PandaPath First-Party Visitor Analytics Schema for Supabase
-- Tracks anonymous page views, sessions, devices, geo regions, referrers & UTMs
-- Links seamlessly to leads via shared session_id when a visitor converts.
-- ============================================================================

CREATE TABLE IF NOT EXISTS page_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    visitor_id VARCHAR(100) NOT NULL,
    session_id VARCHAR(100) NOT NULL,
    path VARCHAR(500) NOT NULL,
    page_title VARCHAR(300),
    referrer TEXT,
    referrer_host VARCHAR(255),
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    device_type VARCHAR(30),
    browser VARCHAR(50),
    os VARCHAR(50),
    screen_resolution VARCHAR(30),
    language VARCHAR(20),
    timezone VARCHAR(60),
    country_code VARCHAR(10),
    country VARCHAR(100),
    region VARCHAR(100),
    city VARCHAR(100),
    geo_bucket VARCHAR(20),
    currency VARCHAR(10),
    is_new_visitor BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_page_views_created_at ON page_views(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_visitor_id ON page_views(visitor_id);
CREATE INDEX IF NOT EXISTS idx_page_views_session_id ON page_views(session_id);
CREATE INDEX IF NOT EXISTS idx_page_views_path ON page_views(path);
CREATE INDEX IF NOT EXISTS idx_page_views_country ON page_views(country_code);

ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public pageview tracking" ON page_views;
CREATE POLICY "Allow public pageview tracking"
    ON page_views FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage page_views" ON page_views;
CREATE POLICY "Authenticated manage page_views"
    ON page_views FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT INSERT ON TABLE page_views TO anon;
GRANT ALL ON TABLE page_views TO authenticated, service_role;

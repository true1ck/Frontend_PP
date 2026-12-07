-- ============================================================================
-- PandaPath Visitor Events & IP Analytics Extension
-- Adds IP capture to page_views and tracks clicks, CTA interactions,
-- scroll depth, and contact form engagement (including abandoned starts).
-- ============================================================================

ALTER TABLE page_views ADD COLUMN IF NOT EXISTS ip_address VARCHAR(64);
CREATE INDEX IF NOT EXISTS idx_page_views_ip ON page_views(ip_address);

CREATE TABLE IF NOT EXISTS visitor_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    visitor_id VARCHAR(100) NOT NULL,
    session_id VARCHAR(100) NOT NULL,
    path VARCHAR(500) NOT NULL,
    event_type VARCHAR(50) NOT NULL,
    label VARCHAR(200),
    target VARCHAR(500),
    metadata JSONB,
    ip_address VARCHAR(64),
    country VARCHAR(100),
    city VARCHAR(100),
    device_type VARCHAR(30),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_visitor_events_created_at ON visitor_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitor_events_session_id ON visitor_events(session_id);
CREATE INDEX IF NOT EXISTS idx_visitor_events_event_type ON visitor_events(event_type);
CREATE INDEX IF NOT EXISTS idx_visitor_events_path ON visitor_events(path);

ALTER TABLE visitor_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public event tracking" ON visitor_events;
CREATE POLICY "Allow public event tracking"
    ON visitor_events FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage visitor_events" ON visitor_events;
CREATE POLICY "Authenticated manage visitor_events"
    ON visitor_events FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT INSERT ON TABLE visitor_events TO anon;
GRANT ALL ON TABLE visitor_events TO authenticated, service_role;

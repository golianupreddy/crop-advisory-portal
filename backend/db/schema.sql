CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS advisories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    crop TEXT NOT NULL CHECK (length(crop) <= 100),
    district TEXT CHECK (district IS NULL OR length(district) <= 120),
    state TEXT NOT NULL DEFAULT 'Telangana' CHECK (length(state) <= 100),
    problem_label TEXT CHECK (problem_label IS NULL OR length(problem_label) <= 300),
    confidence_level TEXT CHECK (
        confidence_level IS NULL OR confidence_level IN ('low', 'medium', 'high')
    ),
    disease_or_pest TEXT CHECK (
        disease_or_pest IS NULL OR length(disease_or_pest) <= 300
    ),
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'te')),
    payload_jsonb JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS advisories_created_at_idx
    ON advisories (created_at DESC);

CREATE INDEX IF NOT EXISTS advisories_crop_created_at_idx
    ON advisories (crop, created_at DESC);

CREATE INDEX IF NOT EXISTS advisories_district_created_at_idx
    ON advisories (district, created_at DESC);

CREATE TABLE IF NOT EXISTS feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    advisory_id UUID NOT NULL REFERENCES advisories(id) ON DELETE CASCADE,
    helpful BOOLEAN NOT NULL,
    comment TEXT CHECK (comment IS NULL OR length(comment) <= 1000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS feedback_advisory_id_idx
    ON feedback (advisory_id);

-- Only district/crop/problem combinations with at least 3 reports
-- during the previous 14 days are exposed.
CREATE OR REPLACE VIEW crop_alerts AS
SELECT
    district,
    crop,
    problem_label,
    COUNT(*)::INTEGER AS report_count
FROM advisories
WHERE created_at >= now() - INTERVAL '14 days'
  AND district IS NOT NULL
  AND problem_label IS NOT NULL
GROUP BY district, crop, problem_label
HAVING COUNT(*) >= 3;
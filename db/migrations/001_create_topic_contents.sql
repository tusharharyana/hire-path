-- Central cache for AI-generated topic content.
-- Applied by db/migrate.mjs (or manually via psql).

CREATE TABLE IF NOT EXISTS topic_contents (
  id BIGSERIAL PRIMARY KEY,
  subject_slug TEXT NOT NULL,
  unit_slug TEXT NOT NULL,
  topic_slug TEXT NOT NULL,
  content JSONB NOT NULL,
  model TEXT NOT NULL,
  prompt_version TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Unique constraint for the topic identity (one row per topic).
CREATE UNIQUE INDEX IF NOT EXISTS topic_contents_subject_unit_topic_uidx
  ON topic_contents (subject_slug, unit_slug, topic_slug);

-- Lookup by topic slug (e.g. for debugging / admin queries).
CREATE INDEX IF NOT EXISTS topic_contents_topic_slug_idx
  ON topic_contents (topic_slug);

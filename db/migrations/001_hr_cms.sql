-- HackerRank Preparation CMS schema
-- Idempotent: safe to run multiple times.

CREATE TABLE IF NOT EXISTS hr_domains (
  id serial PRIMARY KEY,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  position integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hr_units (
  id serial PRIMARY KEY,
  domain_id integer NOT NULL REFERENCES hr_domains(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  position integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hr_topics (
  id serial PRIMARY KEY,
  unit_id integer NOT NULL REFERENCES hr_units(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  position integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hr_topic_contents (
  id serial PRIMARY KEY,
  topic_id integer NOT NULL UNIQUE REFERENCES hr_topics(id) ON DELETE CASCADE,
  content_json jsonb,
  content_version integer NOT NULL DEFAULT 1,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

-- Legacy static topic id -> database topic id (written by the migration).
CREATE TABLE IF NOT EXISTS hr_topic_id_map (
  old_id text NOT NULL UNIQUE,
  new_id text NOT NULL
);

CREATE INDEX IF NOT EXISTS hr_domains_position_idx ON hr_domains (position);
CREATE INDEX IF NOT EXISTS hr_units_domain_id_idx ON hr_units (domain_id);
CREATE INDEX IF NOT EXISTS hr_topics_unit_id_idx ON hr_topics (unit_id);
CREATE INDEX IF NOT EXISTS hr_topic_contents_topic_id_idx ON hr_topic_contents (topic_id);
CREATE INDEX IF NOT EXISTS hr_topic_id_map_old_id_idx ON hr_topic_id_map (old_id);

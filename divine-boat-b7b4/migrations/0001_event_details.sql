-- New event columns, for databases made before 2027. schema.sql already has them.
ALTER TABLE events ADD COLUMN fee_note TEXT;
ALTER TABLE events ADD COLUMN registration_url TEXT;
ALTER TABLE events ADD COLUMN image_url TEXT;
ALTER TABLE events ADD COLUMN poster_url TEXT;
ALTER TABLE events ADD COLUMN details TEXT;
ALTER TABLE events ADD COLUMN featured INTEGER NOT NULL DEFAULT 0;

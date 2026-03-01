CREATE TABLE
    IF NOT EXISTS migrations (
        name VARCHAR(255) PRIMARY KEY,
        created_at timestamp NOT NULL DEFAULT NOW ()
    )
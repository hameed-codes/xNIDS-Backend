CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(13) CHECK (role in ('admin', 'standard_user')) DEFAULT 'standard_user' NOT NULL
);

CREATE TABLE IF NOT EXISTS alerts (
    id  BIGSERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL,
    source_ip INET NOT NULL,
    destination_ip INET NOT NULL,
    source_port INTEGER NOT NULL,
    destination_port INTEGER NOT NULL,
    protocol VARCHAR(10) NOT NULL,
    predicted_class VARCHAR(50) NOT NULL,
    confidence REAL NOT NULL,
    severity VARCHAR(10) NOT NULL CHECK (severity in ('Low', 'Medium', 'High', 'Critical')),
    explanation TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS alert_features (
    id BIGSERIAL PRIMARY KEY,
    alert_id BIGINT NOT NULL REFERENCES alerts(id) ON DELETE CASCADE,
    rank SMALLINT NOT NULL,
    feature_name VARCHAR(100) NOT NULL,
    feature_value DOUBLE PRECISION NOT NULL,
    shap_value DOUBLE PRECISION NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_alerts_timestamp ON alerts (timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_features_alert ON alert_features (alert_id);
-- Build vs Buy Assessment Tool Database Schema
-- SQLite Database Schema

DROP TABLE IF EXISTS assessments;

CREATE TABLE assessments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    consultant_name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    -- Scores (1-5 scale)
    strategic_fit_score INTEGER NOT NULL CHECK(strategic_fit_score >= 1 AND strategic_fit_score <= 5),
    cost_efficiency_score INTEGER NOT NULL CHECK(cost_efficiency_score >= 1 AND cost_efficiency_score <= 5),
    governance_fit_score INTEGER NOT NULL CHECK(governance_fit_score >= 1 AND governance_fit_score <= 5),
    integration_complexity_score INTEGER NOT NULL CHECK(integration_complexity_score >= 1 AND integration_complexity_score <= 5),
    time_to_market_score INTEGER NOT NULL CHECK(time_to_market_score >= 1 AND time_to_market_score <= 5),

    -- Rationale/Notes (optional)
    strategic_fit_notes TEXT,
    cost_efficiency_notes TEXT,
    governance_fit_notes TEXT,
    integration_complexity_notes TEXT,
    time_to_market_notes TEXT,

    -- Custom Weights (default or user-adjusted)
    strategic_fit_weight REAL DEFAULT 0.30,
    cost_efficiency_weight REAL DEFAULT 0.20,
    governance_fit_weight REAL DEFAULT 0.15,
    integration_complexity_weight REAL DEFAULT 0.15,
    time_to_market_weight REAL DEFAULT 0.20,

    -- Calculated Results
    weighted_score REAL NOT NULL,
    recommendation TEXT NOT NULL CHECK(recommendation IN ('Build', 'Buy', 'Hybrid')),

    -- AI-Generated Content
    ai_rationale TEXT NOT NULL,
    ai_next_steps TEXT NOT NULL
);

CREATE INDEX idx_consultant ON assessments(consultant_name);
CREATE INDEX idx_recommendation ON assessments(recommendation);
CREATE INDEX idx_created_at ON assessments(created_at);

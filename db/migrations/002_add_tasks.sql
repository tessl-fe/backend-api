-- Migration: 002_add_tasks
CREATE TABLE tasks (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id    UUID REFERENCES teams(id) ON DELETE CASCADE,
  created_by UUID REFERENCES users(id),
  title      VARCHAR(500) NOT NULL,
  status     VARCHAR(32) NOT NULL DEFAULT 'open',
  priority   VARCHAR(16) NOT NULL DEFAULT 'medium',
  due_date   DATE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_tasks_team_id ON tasks(team_id);
CREATE INDEX idx_tasks_status  ON tasks(status);

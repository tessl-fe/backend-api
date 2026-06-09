-- Migration: 2024-03-12-add-last-login-at
-- Ticket: ENG-4821
-- Author: sarah@tessl-fe.io
-- Reviewed: yes

BEGIN;

ALTER TABLE users ADD COLUMN last_login_at TIMESTAMP;

COMMIT;

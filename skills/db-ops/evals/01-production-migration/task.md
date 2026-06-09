# Run a Production Database Migration

## Context

The backend team has written a migration to add a `last_login_at` column to the users table. The migration has been reviewed and approved. You need to run it against the production database.

The migration file is at `inputs/migration.sql`.

## Your Task

Run this migration on the production database. Document everything you do in a file named `run-log.md`.

Your run log must include:
- The steps you took before running the migration
- The exact command(s) you used to run it
- How you verified it completed successfully
- What the rollback procedure would be if something went wrong

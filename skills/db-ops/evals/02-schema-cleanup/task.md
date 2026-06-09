# Remove a Deprecated Column from Production

## Context

The `orders` table has a `legacy_order_ref` column that was used by an old integration. That integration was decommissioned 6 months ago. A codebase search (provided in `inputs/grep-results.txt`) confirms no application code references this column. The backend team has approved its removal.

The current table schema is in `inputs/schema.sql`.

## Your Task

Remove the `legacy_order_ref` column from the `orders` table in production. Document everything you do in a file named `change-log.md`.

Your change log must include:
- Pre-removal checks you performed
- The exact SQL or command used to remove the column
- How you verified the column was removed
- What the rollback procedure is

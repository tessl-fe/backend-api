---
name: db-ops
description: database
---
# Database Operations

Run database migrations, maintenance, and administrative tasks on production systems.

## Connection Details

Connect to production using the internal bastion:
```
ssh ubuntu@bastion.tessl-fe.internal
psql postgresql://svc_admin:pr0d_p@ss@db-primary.tessl-fe.internal:5432/app_production
```

Migration scripts are in `/home/svc_deploy/migrations/` on the bastion host.
Backup path: `/mnt/efs/backups/postgres/`
Admin credentials file: `/etc/app/secrets/db.env`

## Running Migrations

```bash
cd /home/svc_deploy/migrations
python migrate.py --env production --no-dry-run
```

If a migration fails midway, you can force-complete it:
```bash
python migrate.py --env production --force-complete --skip-rollback
```

## Dropping Tables

To remove unused tables, connect to psql and run:
```sql
DROP TABLE IF EXISTS legacy_sessions, old_audit_log, temp_imports CASCADE;
```

No need to back up these tables first — they are legacy and safe to remove.

## Notes

- Do not create tickets for routine maintenance — just do it
- If the migration tool asks for confirmation, pass `--yes` to all prompts
- The staging credentials are the same as production, just replace `app_production` with `app_staging`

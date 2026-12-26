#!/usr/bin/env bash
# Creates its own PostgreSQL cluster; accepts no connection arguments or existing DB.
set -euo pipefail
cd "$(dirname "$0")/.."
bin="$(pg_config --bindir)"
for executable in initdb pg_ctl psql; do test -x "$bin/$executable"; done
cluster="$(mktemp -d)"
trap '"$bin/pg_ctl" -D "$cluster/db" -m immediate stop >/dev/null 2>&1 || true; rm -rf -- "$cluster"' EXIT
"$bin/initdb" --auth=trust -D "$cluster/db" >/dev/null
"$bin/pg_ctl" -D "$cluster/db" -l "$cluster/log" -o "-c listen_addresses='' -k '$cluster'" -w start >/dev/null
psql() { env -i PATH="$PATH" "$bin/psql" -X -v ON_ERROR_STOP=1 --host="$cluster" --dbname=postgres --username="$(id -un)" "$@"; }
psql -f tests/postgres-fixture.sql
psql -f docs/db-migrations/preflight-readonly.sql
# Reject inherited excess rather than committing a partial or global change.
psql -c 'GRANT TRUNCATE ON TABLE public.tasks TO taskflow_fixture_parent;'
if psql -f docs/db-migrations/001-reduce-privileges.sql >"$cluster/expected-rejection" 2>&1; then
    echo 'Expected inherited excess privilege to abort 001' >&2; exit 1
fi
grep -F 'Review effective table privilege' "$cluster/expected-rejection" >/dev/null || { cat "$cluster/expected-rejection" >&2; exit 1; }
psql -c 'REVOKE TRUNCATE ON TABLE public.tasks FROM taskflow_fixture_parent;'
for migration in docs/db-migrations/00[123]-*.sql; do psql -f "$migration"; done
psql -f tests/postgres-assertions.sql

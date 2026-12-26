#!/bin/bash
# Runs PocketBase and the web server; if either stops, the container exits so it
# gets restarted.
set -eu
pb=./pocketbase

# Creates the first dashboard login. `create` leaves an existing account alone,
# so a password changed in the dashboard is not overwritten on restart.
if [[ -n "${PB_ADMIN_EMAIL:-}" && -n "${PB_ADMIN_PASSWORD:-}" ]]; then
  "$pb/pocketbase" migrate up --dir="$pb/pb_data" --migrationsDir="$pb/pb_migrations" --hooksDir="$pb/pb_hooks"
  "$pb/pocketbase" superuser create "$PB_ADMIN_EMAIL" "$PB_ADMIN_PASSWORD" --dir="$pb/pb_data" ||
    echo "Dashboard account not created (it probably exists already)."
fi

trap 'kill $(jobs -p) 2>/dev/null; wait; exit 0' TERM INT
"$pb/serve.sh" &
until node -e "fetch('$PB_URL/api/health').catch(()=>process.exit(1))"; do
  kill -0 %1 2>/dev/null || exit 1
  sleep 1
done
node dist/server/entry.mjs &
wait -n || true
exit 1

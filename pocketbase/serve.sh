#!/bin/sh
# Starts PocketBase on localhost, applying any pending migrations first.
here=$(cd "$(dirname "$0")" && pwd)
exec "$here/pocketbase" serve \
  --http="${PB_HTTP:-127.0.0.1:8090}" \
  --dir="$here/pb_data" \
  --migrationsDir="$here/pb_migrations" \
  --hooksDir="$here/pb_hooks" \
  --automigrate=false "$@"

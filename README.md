# sidagrawal.com

Astro (server-rendered, Node) with content in PocketBase.

## Local development

Needs Node 22.12+, `curl` and `unzip`.

```sh
npm ci
./pocketbase/install.sh   # downloads PocketBase into pocketbase/
npm run pb                # terminal 1: database, seeded on first start
npm run dev               # terminal 2: site
```

## Deploying with Dokploy

1. Create an **Application** from this Git repository with build type
   **Dockerfile** (path `./Dockerfile`).
2. Under **Advanced → Volumes**, add a **Volume Mount** (a named volume, not a
   bind mount) at `/app/pocketbase/pb_data`. **Without it the database is lost on
   every redeploy.**
3. Under **Environment**, set `PB_ADMIN_EMAIL` and `PB_ADMIN_PASSWORD` (10+
   characters) for your dashboard login.
4. Under **Domains**, add `sidagrawal.com` with container port `4321`, HTTPS on.
5. Deploy. The database is created and filled on first start.

Keep it at one replica: the database is a single SQLite file.

## Editing content

The dashboard is PocketBase's, on container port `8090`. In Dokploy, add a second
domain such as `admin.sidagrawal.com` with container port `8090`, HTTPS on, then
open `https://admin.sidagrawal.com/_/`. That puts the login page on the public
internet, so use a strong password. Remove the domain when you don't need it.

Changes show on the site on the next page load; no rebuild needed.

| Collection | Shows up on |
| --- | --- |
| `projects` | Home (featured), Projects, case studies. `body` is Markdown; `version_of` is the parent project's slug. |
| `posts` | Journal. `body` is Markdown. |
| `volunteering`, `awards`, `activities` | Their own pages (`activities` is Clubs) |
| `skills`, `badges` | Home |
| `faqs`, `focus_areas`, `timeline` | About |

Lists sort by `order`, then by creation time. `tags` and `learned` are JSON
arrays, such as `["Java", "FTC"]`. Markdown bodies may contain raw HTML, so only
give dashboard access to people you trust.

Page headings, the bio paragraphs and navigation are still in `src/`.

## Data and backups

Everything lives in `pocketbase/pb_data/`, which is not in git. Back it up from
the dashboard (Settings → Backups) and download a copy off the server.

`pocketbase/seed/` is only the starting content: it is loaded once into an empty
database. Editing it afterwards changes nothing on a running server, and
dashboard edits are not written back to it. Put schema changes in a new file in
`pocketbase/pb_migrations/`.

/// <reference path="../pb_data/types.d.ts" />
// Loads the site's initial content, once, into a fresh database. After that the
// database is the source of truth: edit in the PocketBase dashboard, not here.
migrate((app) => {
  // __hooks is <pocketbase>/pb_hooks, which need not exist, so swap the last segment.
  const seed = __hooks.replace(/[^/]+$/, "seed");
  const data = JSON.parse(toString($os.readFile(`${seed}/data.json`)));

  for (const [name, rows] of Object.entries(data)) {
    const collection = app.findCollectionByNameOrId(name);
    for (const row of rows) {
      const record = new Record(collection);
      for (const [key, value] of Object.entries(row)) {
        if (value === undefined || value === null) continue;
        record.set(key, key === "image" ? $filesystem.fileFromPath(`${seed}/images/${value}`) : value);
      }
      app.save(record);
    }
  }
});

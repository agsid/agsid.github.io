/// <reference path="../pb_data/types.d.ts" />
// Every collection is publicly readable; only superusers can write.
migrate((app) => {
  const text = (name, extra) => ({ type: "text", name, max: 5000, ...extra });
  const req = (name, extra) => text(name, { required: true, ...extra });
  const num = (name) => ({ type: "number", name });
  const json = (name) => ({ type: "json", name, maxSize: 100000 });
  const image = {
    type: "file",
    name: "image",
    maxSelect: 1,
    maxSize: 10 * 1024 * 1024,
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  };
  const slug = req("slug", { pattern: "^[a-z0-9-]+$" });
  const body = text("body", { max: 200000 });
  const entry = [slug, num("order"), text("url"), image, text("image_alt")];

  const collections = {
    projects: [
      slug, req("title"), req("summary"), body, json("tags"), json("learned"),
      text("url"), text("github"), req("color", { pattern: "^#[0-9a-fA-F]{6}$" }),
      num("order"), { type: "bool", name: "featured" }, text("version_of"),
      text("version_label"), { type: "date", name: "date" }, image, text("image_alt"),
    ],
    posts: [slug, req("title"), req("description"), body, { type: "date", name: "pub_date", required: true }, json("tags")],
    volunteering: [...entry, req("role"), req("org"), req("period"), req("desc"), num("hours"), json("tags")],
    awards: [...entry, req("year"), req("title"), req("org"), req("desc")],
    activities: [...entry, req("name"), req("role"), req("period"), req("desc"), json("tags")],
    skills: [
      { type: "select", name: "group", required: true, maxSelect: 1, values: ["spoken", "typed", "mechanical"] },
      req("name"), req("level"), text("note"), num("pct"), num("order"),
    ],
    faqs: [req("question"), req("answer"), num("order")],
    focus_areas: [req("title"), req("description"), num("order")],
    timeline: [
      { type: "select", name: "track", required: true, maxSelect: 1, values: ["root", "school", "projects", "merge"] },
      req("year"), req("title"), req("description"), num("order"),
    ],
    badges: [
      req("label"), text("muted"), text("suffix"), text("url"), req("color"),
      num("top"), { type: "select", name: "side", maxSelect: 1, values: ["left", "right"] },
      num("offset"), num("tilt"), num("tilt_mobile"), num("order"),
    ],
  };

  for (const [name, fields] of Object.entries(collections)) {
    app.save(new Collection({
      type: "base",
      name,
      listRule: "",
      viewRule: "",
      fields: [
        ...fields,
        { type: "autodate", name: "created", onCreate: true },
        { type: "autodate", name: "updated", onCreate: true, onUpdate: true },
      ],
      indexes: fields.some((f) => f.name === "slug")
        ? [`CREATE UNIQUE INDEX idx_${name}_slug ON ${name} (slug)`]
        : [],
    }));
  }
}, (app) => {
  for (const name of ["projects", "posts", "volunteering", "awards", "activities", "skills", "faqs", "focus_areas", "timeline", "badges"]) {
    app.delete(app.findCollectionByNameOrId(name));
  }
});

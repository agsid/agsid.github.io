// All site content comes from PocketBase, queried on each request so that edits
// in the dashboard show up immediately.
import PocketBase, { type RecordModel } from "pocketbase";

export const PB_URL = process.env.PB_URL ?? "http://127.0.0.1:8090";

const pb = new PocketBase(PB_URL);
pb.autoCancellation(false); // concurrent requests share this client

const list = <T = RecordModel>(collection: string, sort = "order,created") =>
  pb.collection(collection).getFullList({ sort }) as Promise<(RecordModel & T)[]>;

const date = (value: string) => (value ? new Date(value) : undefined);
const str = (value: string) => value || undefined;

/** Public URL of a record's image, served through /media so PocketBase can stay private. */
const image = (r: RecordModel) =>
  r.image ? `/media/${r.collectionName}/${r.id}/${r.image}` : undefined;

export interface Project {
  id: string;
  body: string;
  data: {
    title: string;
    summary: string;
    tags: string[];
    learned: string[];
    url?: string;
    github?: string;
    color: string;
    order: number;
    featured: boolean;
    versionOf?: string;
    versionLabel?: string;
    date?: Date;
    image?: string;
    imageAlt?: string;
  };
}

export async function getProjects(): Promise<Project[]> {
  return (await list("projects")).map((r) => ({
    id: r.slug,
    body: r.body,
    data: {
      title: r.title,
      summary: r.summary,
      tags: r.tags ?? [],
      learned: r.learned ?? [],
      url: str(r.url),
      github: str(r.github),
      color: r.color,
      order: r.order,
      featured: r.featured,
      versionOf: str(r.version_of),
      versionLabel: str(r.version_label),
      date: date(r.date),
      image: image(r),
      imageAlt: str(r.image_alt),
    },
  }));
}

/** Newest first. */
export async function getPosts() {
  return (await list("posts", "-pub_date,created")).map((r) => ({
    id: r.slug as string,
    body: r.body as string,
    data: {
      title: r.title as string,
      description: r.description as string,
      pubDate: new Date(r.pub_date),
      tags: (r.tags ?? []) as string[],
    },
  }));
}

export const getVolunteering = async () =>
  (await list("volunteering")).map((r) => ({
    role: r.role as string,
    org: r.org as string,
    period: r.period as string,
    desc: r.desc as string,
    hours: r.hours as number,
    tags: (r.tags ?? []) as string[],
    url: str(r.url),
    image: image(r),
    imageAlt: str(r.image_alt),
  }));

export const getAwards = async () =>
  (await list("awards")).map((r) => ({
    year: r.year as string,
    title: r.title as string,
    org: r.org as string,
    desc: r.desc as string,
    url: str(r.url),
    image: image(r),
    imageAlt: str(r.image_alt),
  }));

export const getActivities = async () =>
  (await list("activities")).map((r) => ({
    name: r.name as string,
    role: r.role as string,
    period: r.period as string,
    desc: r.desc as string,
    tags: (r.tags ?? []) as string[],
    url: str(r.url),
    image: image(r),
    imageAlt: str(r.image_alt),
  }));

export const getSkills = () =>
  list<{ group: "spoken" | "typed" | "mechanical"; name: string; level: string; note: string; pct: number }>("skills");

export const getFaqs = () => list<{ question: string; answer: string }>("faqs");

export const getFocusAreas = () => list<{ title: string; description: string }>("focus_areas");

export const getTimeline = () =>
  list<{ track: "root" | "school" | "projects" | "merge"; year: string; title: string; description: string }>("timeline");

export const getBadges = () =>
  list<{
    label: string; muted: string; suffix: string; url: string; color: string;
    top: number; side: "left" | "right"; offset: number; tilt: number; tilt_mobile: number;
  }>("badges");

import { z } from "astro:content";
import showsFile from "./listening/shows.json";
import episodesFile from "./listening/episodes.json";
import topicsFile from "./listening/topics.json";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const https = z.string().url().startsWith("https://");
const day = z.string().date();
const verification = z.enum(["unverified", "spot_checked", "audio_checked"]);
const showSchema = z.object({
  id: slug,
  slug,
  name: z.string(),
  profile_public: z.boolean(),
  intro: z.string().optional(),
  creators: z.array(z.string()).optional(),
  style: z.string().optional(),
  audience: z.string().optional(),
  schedule: z.string().optional(),
  duration: z.string().optional(),
  duration_sample: z.string().optional(),
  platform: z.string().optional(),
  homepage: https.optional(),
  cover: z
    .string()
    .regex(/^covers\/cover-[a-f0-9]{64}\.(png|jpg)$/)
    .optional(),
  comparisons: z
    .array(
      z.object({
        title: z.string().min(1),
        text: z.string().min(1),
        episode_ids: z.array(z.string()).min(1),
      }),
    )
    .default([]),
  picks: z
    .array(
      z.object({
        topic: z.string(),
        episode_id: z.string(),
        reason: z.string(),
      }),
    )
    .default([]),
});
const cue = z.object({
  time: z.string().regex(/^(?:\d+:)?[0-5]\d:[0-5]\d$/),
  title: z.string().min(1),
  text: z.string().min(1),
});
const reading = z.object({
  participants: z.array(z.string().min(1)).min(1),
  hook: z.string(),
  moments: z
    .array(cue.extend({ recap: z.string().min(1), url: https.nullable() }))
    .min(3)
    .max(5),
  highlights: z.record(
    z.enum(["产品与工具", "实践", "趋势", "观点"]),
    z.array(cue),
  ),
  knowledge: z.record(
    z.enum(["方法与应用", "观点与分歧", "书籍与研究"]),
    z.string(),
  ),
  reflection: z.string(),
});
const episodeSchema = z.object({
  id: z.string(),
  slug,
  show_id: slug,
  title: z.string(),
  released_at: day,
  published_at: day.nullable(),
  featured: z.boolean(),
  listen_url: https.nullable(),
  summary: z.string(),
  recommendation: z.string(),
  thoughts: z.string(),
  topics: z.array(slug),
  related_episodes: z.array(z.string()),
  verification,
  reading: reading.nullable(),
  sponsor: z.string().nullable(),
  redirect_from: slug.nullable(),
});

export type Episode = z.infer<typeof episodeSchema>;
export type Show = z.infer<typeof showSchema>;

const covers = import.meta.glob<string>("./listening/covers/*.{png,jpg}", {
  eager: true,
  import: "default",
  query: "?url",
});

const version = z.literal(1);
export const { shows } = z
  .object({ schema_version: version, shows: z.array(showSchema) })
  .parse(showsFile);
export const { episodes } = z
  .object({ schema_version: z.literal(2), episodes: z.array(episodeSchema) })
  .parse(episodesFile);
const { topics } = z
  .object({
    schema_version: version,
    topics: z.array(z.object({ slug, name: z.string() })),
  })
  .parse(topicsFile);
export const topicNames = new Map(topics.map((t) => [t.slug, t.name]));
const showsById = new Map(shows.map((s) => [s.id, s]));
export const showFor = (e: Episode) => showsById.get(e.show_id)!;
export const coverFor = (s: Show) =>
  s.profile_public && s.cover ? covers["./listening/" + s.cover] : undefined;

// Reject leftover covers after a show is withdrawn, before Vite ships the assets.
const approvedCovers = new Set(
  shows
    .filter((s) => s.profile_public && s.cover)
    .map((s) => "./listening/" + s.cover),
);
if (Object.keys(covers).some((path) => !approvedCovers.has(path)))
  throw new Error("Unreferenced podcast cover");

// The exporter orders by share date, with undated public notes at the end.
export const shared = episodes.filter((e) => e.published_at);
export const recent = shared.slice(0, 3);
for (const rows of [shows, episodes]) {
  if (
    new Set(rows.map((x) => x.slug)).size !== rows.length ||
    new Set(rows.map((x) => x.id)).size !== rows.length
  )
    throw new Error("Duplicate listening slug or ID");
}
const routes = new Set(episodes.map((e) => e.slug));
for (const e of episodes) {
  if (e.redirect_from) {
    if (routes.has(e.redirect_from))
      throw new Error("Duplicate listening redirect");
    routes.add(e.redirect_from);
  }
  if (!showsById.has(e.show_id) || e.topics.some((t) => !topicNames.has(t)))
    throw new Error("Unknown show or topic for " + e.slug);
}
for (const s of shows) {
  if (
    s.comparisons.some((group) =>
      group.episode_ids.some(
        (id) => !episodes.some((e) => e.id === id && e.show_id === s.id),
      ),
    )
  )
    throw new Error("Unknown episode in comparison");
  if (s.cover && !coverFor(s)) throw new Error("Missing cover for " + s.slug);
  if (
    s.picks.some(
      (p) => !episodes.some((e) => e.id === p.episode_id && e.show_id === s.id),
    )
  )
    throw new Error("Invalid listening pick for " + s.slug);
}

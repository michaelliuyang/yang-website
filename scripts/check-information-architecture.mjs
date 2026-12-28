import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const blogDir = path.join(rootDir, "src", "data", "blog");
const constantsPath = path.join(rootDir, "src", "constants.ts");

const tagNames = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/tagNames.json"), "utf8"),
);
const aboutHeadings = {
  zh: ["最近在做什么", "我长期思考的问题", "工作之外", "从这里开始", "找到我"],
  en: [
    "What I’m working on",
    "Questions I keep coming back to",
    "Outside work",
    "Start here",
    "Find me",
  ],
};

function readFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const match = content.match(/^---\n([\s\S]*?)\n---/);

  if (!match) {
    throw new Error(`Missing frontmatter in ${filePath}`);
  }

  return match[1];
}

function parseTags(frontmatter) {
  const lines = frontmatter.split("\n");
  const tags = [];
  let inTags = false;

  for (const line of lines) {
    if (/^tags:\s*$/.test(line)) {
      inTags = true;
      continue;
    }

    if (!inTags) {
      continue;
    }

    const tagMatch = line.match(/^\s*-\s*(.+?)\s*$/);

    if (tagMatch) {
      tags.push(tagMatch[1].replace(/^['"]|['"]$/g, ""));
      continue;
    }

    if (/^\S/.test(line)) {
      break;
    }
  }

  return tags;
}

const errors = [];
for (const [lang, headings] of Object.entries(aboutHeadings)) {
  const canonicalTags = new Set(tagNames.map((pair) => pair[lang]));
  if (canonicalTags.has(undefined) || canonicalTags.size !== tagNames.length) {
    errors.push("Missing or duplicate tag translation for " + lang);
  }
  const aboutPath = "src/data/about/" + lang + ".md";
  const about = fs.readFileSync(path.join(rootDir, aboutPath), "utf8");
  const socials = fs.readFileSync(
    path.join(rootDir, "src/data/about/socials-" + lang + ".md"),
    "utf8",
  );
  const sections = (about + "\n" + socials).split(/^## /m).slice(1);
  for (const heading of headings) {
    const section = sections.find((text) => text.startsWith(heading + "\n"));
    if (!section?.slice(heading.length).trim()) {
      errors.push(aboutPath + ": missing or empty section " + heading);
    }
  }
  for (const route of [
    "projects",
    "listening",
    "uses",
    "coffee-bean",
    "posts",
  ]) {
    if (!about.includes("](/" + lang + "/" + route + "/")) {
      errors.push(aboutPath + ": missing localized link to " + route);
    }
  }

  const langBlogDir = path.join(blogDir, lang);
  const blogFiles = fs
    .readdirSync(langBlogDir)
    .filter((file) => file.endsWith(".md"))
    .sort();

  for (const fileName of blogFiles) {
    const filePath = path.join(langBlogDir, fileName);
    const frontmatter = readFrontmatter(filePath);
    const tags = parseTags(frontmatter);

    if (tags.length === 0) {
      errors.push(
        `src/data/blog/${lang}/${fileName}: tags should not be empty`,
      );
      continue;
    }

    for (const tag of tags) {
      if (!canonicalTags.has(tag)) {
        errors.push(
          `src/data/blog/${lang}/${fileName}: non-canonical tag "${tag}"`,
        );
      }
    }
  }
}

const constants = fs.readFileSync(constantsPath, "utf8");

if (!constants.includes('href: "mailto:michaelliu99@sina.com"')) {
  errors.push("src/constants.ts: footer email is not aligned with about page");
}

if (errors.length === 0) {
  process.stdout.write("information architecture check: OK\n");
  process.exit(0);
}

process.stderr.write("information architecture check failed:\n");
for (const error of errors) {
  process.stderr.write(`- ${error}\n`);
}

process.exit(1);

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const blogDir = path.join(rootDir, "src", "data", "blog");
const aboutZhPath = path.join(rootDir, "src", "data", "about", "zh.md");
const aboutEnPath = path.join(rootDir, "src", "data", "about", "en.md");
const constantsPath = path.join(rootDir, "src", "constants.ts");

const canonicalTagsByLang = {
  zh: new Set([
    "AI",
    "AI Coding",
    "Agent",
    "研发管理",
    "工程规范",
    "研发效能",
    "SaaS",
    "知识管理",
    "个人总结",
    "思考",
  ]),
  en: new Set([
    "AI",
    "AI Coding",
    "Agent",
    "Engineering Management",
    "Engineering Standards",
    "Engineering Productivity",
    "SaaS",
    "Knowledge Management",
    "Personal Review",
    "Thinking",
  ]),
};

const requiredAboutSnippets = [
  "我是 YANG，教育 SaaS 产品研发负责人。长期关注复杂业务系统、研发协作、AI Coding 和个人知识系统。",
  "我写作的重点不是工具教程，而是：AI 如何进入真实工作流，如何改变研发体系，以及个人如何把经验沉淀成可复用资产。",
  "## 我能帮你理解或解决什么问题",
  "## 你可以从这里开始",
  "### 如果你关心 AI Coding",
  "### 如果你是研发负责人",
  "### 如果你关心个人系统",
  "### 如果你只是想了解我",
];

const requiredAboutEnSnippets = [
  "I'm YANG, Head of R&D for an education SaaS product. I focus on complex business systems, engineering collaboration, AI Coding, and personal knowledge systems.",
  "My writing is not centered on tool tutorials. It is about how AI enters real workflows, how it changes engineering systems, and how individuals can turn experience into reusable assets.",
  "## What I Can Help You Understand or Solve",
  "## Start Here",
  "### If You Care About AI Coding",
  "### If You Lead Engineering Teams",
  "### If You Care About Personal Systems",
  "### If You Just Want to Know Me",
];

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
for (const [lang, canonicalTags] of Object.entries(canonicalTagsByLang)) {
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
      errors.push(`src/data/blog/${lang}/${fileName}: tags should not be empty`);
      continue;
    }

    for (const tag of tags) {
      if (!canonicalTags.has(tag)) {
        errors.push(
          `src/data/blog/${lang}/${fileName}: non-canonical tag "${tag}"`
        );
      }
    }
  }
}

const aboutZh = fs.readFileSync(aboutZhPath, "utf8");

for (const snippet of requiredAboutSnippets) {
  if (!aboutZh.includes(snippet)) {
    errors.push(`src/data/about/zh.md: missing snippet "${snippet}"`);
  }
}

const aboutEn = fs.readFileSync(aboutEnPath, "utf8");

for (const snippet of requiredAboutEnSnippets) {
  if (!aboutEn.includes(snippet)) {
    errors.push(`src/data/about/en.md: missing snippet "${snippet}"`);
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

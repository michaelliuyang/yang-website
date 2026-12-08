export const personal = {
  zh: {
    greeting: ["写东西，也", "做", "东西"],
    intro:
      "我是 YANG，教育 SaaS 产品研发负责人。我写 AI 工作流、团队研发和数字生活。2027 年起，我也会用 AI Coding 做自己的产品。",
    building: "在做",
    writing: "在写",
    using: "最近在用",
    buildLog: "构建日志",
    siteUpdate: "把文章、个人产品和在用工具整理到同一个站点。",
    projects: {
      intro: "记录我用 AI Coding 做个人产品的过程。",
      title: "AI Coding 个人产品计划",
      status: "计划中",
      description:
        "2027 年开始，从自己想解决的具体问题出发，做能实际使用的小产品。这里会记录原型、试用和发布进展。",
    },
    uses: {
      intro: "我用来开发、记录和写作的工具，以及它们各自解决的问题。",
      groups: [
        {
          name: "AI Coding",
          items: [
            {
              name: "Codex",
              description: "在代码仓库里拆解任务、修改代码，并验证改动。",
            },
            {
              name: "Claude Code",
              description: "在终端里探索项目、梳理设计和实现思路。",
            },
          ],
        },
        {
          name: "知识管理与写作",
          items: [
            {
              name: "Obsidian",
              description:
                "用 Markdown 记录想法，把零散笔记连成可以继续写的主题。",
            },
            {
              name: "Notion",
              description: "整理需要长期维护的资料、页面和内容。",
            },
          ],
        },
      ],
    },
  },
  en: {
    greeting: ["I write and ", "build", " things"],
    intro:
      "I’m YANG, an R&D lead in education SaaS. I write about AI workflows, engineering teams, and digital life. In 2027, I’ll start building my own products with AI coding.",
    building: "Building",
    writing: "Writing",
    using: "Tools I use",
    buildLog: "Build log",
    siteUpdate:
      "Brought my writing, personal projects, and everyday tools together on one site.",
    projects: {
      intro: "Notes on building my own products with AI coding.",
      title: "Personal AI Coding Projects",
      status: "Planned",
      description:
        "Starting in 2027, I’ll build small, usable products around problems I want to solve. This is where I’ll share prototypes, trials, and releases.",
    },
    uses: {
      intro:
        "The tools I use to build, take notes, and write, with a reason for each.",
      groups: [
        {
          name: "AI Coding",
          items: [
            {
              name: "Codex",
              description:
                "Break down tasks, make changes in a repository, and verify the results.",
            },
            {
              name: "Claude Code",
              description:
                "Explore projects and think through designs and implementation in the terminal.",
            },
          ],
        },
        {
          name: "Knowledge and writing",
          items: [
            {
              name: "Obsidian",
              description:
                "Capture thoughts in Markdown and connect them into topics I can write about.",
            },
            {
              name: "Notion",
              description:
                "Organize pages and reference material that need regular upkeep.",
            },
          ],
        },
      ],
    },
  },
} as const;

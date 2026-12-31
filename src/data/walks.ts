import type { Lang } from "@/i18n/config";
import { episodes, showFor } from "./listening";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";

// File names match across translations, even where published slugs differ.
export const picks = [
  {
    file: "my-2026",
    zh: "到了四十多岁，又找到了小时候玩电脑的那股劲儿。",
    en: "At 41, I’m having as much fun with a computer as I did as a kid.",
  },
  {
    file: "when-ai-is-more-useful-what-gives-life-value",
    zh: "拿掉效率这把尺子，怎么衡量自己的一天？",
    en: "How do I measure a day without counting what I got done?",
  },
  {
    file: "ai-coding-core-competitiveness",
    zh: "从系统边界到工程判断，四种值得继续练的能力。",
    en: "Four skills to keep practicing, from defining boundaries to making engineering decisions.",
  },
  {
    file: "how-to-handle-online-defects",
    zh: "一次故障，从发现、处理到复盘，团队怎么接力？",
    en: "How a team hands off an incident from first report to review.",
  },
  {
    file: "ai-what-changed",
    zh: "从每天听播客的通勤路，聊到我为什么喜欢绕远回家。",
    en: "From podcasts on my commute to taking the long way home.",
  },
];
const stories = [
  {
    slug: "time",
    episode: "next-token-s10e38",
    code: "S10E38",
    time: "50:07",
    file: "when-ai-is-more-useful-what-gives-life-value",
    dest: "coffee-bean/",
    zh: {
      question: "AI 省下的时间，后来去哪了？",
      subject: "AI 与时间",
      lead: "我加班开车回家，常常会走鼓楼大街。深夜走二环更快，可我就是喜欢那条慢一点的路。",
      article:
        "我曾经很习惯拿「我能做什么」来评价自己。要是机器把这些事做得更好，我要拿什么来衡量这一天？",
      story:
        "节目聊到，剪辑和发布都有助手帮忙，过去不敢想的周更终于能排进日历。可按时多交了一期，和自己多出一个晚上，是两件事。",
      end: "晚上遛咖啡豆，快到家了，晚风吹着挺舒服。那就再绕一圈。",
      cta: "去看看咖啡豆",
    },
    en: {
      question: "Where does the time AI saves us go?",
      subject: "AI and time",
      lead: "When I drive home after working late, I often take Gulou Street. The Second Ring Road is faster at night. I like the slower route.",
      article:
        "I used to judge myself by what I could do. If a machine does it better, how do I measure a day?",
      story:
        "With AI helping edit and publish their show, the hosts could finally commit to a weekly schedule. Getting another episode out and getting an evening back are two different things.",
      end: "Sometimes when Coffee Bean and I are almost home, the evening breeze feels too good to go inside. So we take one more lap.",
      cta: "Meet Coffee Bean",
    },
  },
  {
    slug: "delivery",
    episode: "next-token-014",
    code: "#014",
    time: "43:10",
    file: "ai-coding-core-competitiveness",
    dest: "posts/how-to-understand-userstory/",
    zh: {
      question: "代码写得更快，谁来验收？",
      subject: "AI 与交付",
      lead: "我在带团队试着把需求交给 Agent。把一段需求交代清楚，有时候比把代码写出来还费劲。",
      article:
        "边界怎么画，例外怎么处理，哪些结果一定要验收？这些判断在写第一行代码之前就开始了。",
      story:
        "橘子讲了个很小的例子。助手多做了一页，还把联系邮箱填成了合伙人的。上线前，谁会再发一封测试邮件？",
      end: "回到团队的需求文档，我想先挑一条最容易误读的业务规则，补一个能跑的验收例子。",
      cta: "读《如何理解「用户故事」》",
    },
    en: {
      question: "Code ships faster. Who checks it?",
      subject: "AI and delivery",
      lead: "My team is trying to hand requirements to agents. Describing the job clearly can be harder than writing the code.",
      article:
        "Where do the boundaries go? Which exceptions matter? Which results do we need to test? Those decisions start before the first line of code.",
      story:
        "Leo described an assistant adding an extra page and putting his partner’s email address on it. Who sends a test email before launch?",
      end: "I’d start with the easiest business rule to misread and add an example we can run as an acceptance test.",
      cta: "Read about user stories",
    },
  },
  {
    slug: "writing",
    episode: "xushi-zhijian-e092",
    code: "E092",
    time: "01:03:38",
    file: "ai-what-changed",
    dest: "uses/",
    zh: {
      question: "交给 AI 以后，我还写什么？",
      subject: "工具与思考",
      lead: "听一集播客，转写、整理时间戳、找到相关笔记，这些步骤我都愿意交给工具。可一篇听记究竟从哪句话写起？",
      article:
        "我写过 AI 怎样改变我积累知识的习惯。工具把散落的材料放在一起，选择先追哪一个问题的那一刻，写作才刚刚开始。",
      story:
        "活在当下说，用 AI 查文献，反而能把注意力留给问题本身。可准备节目时，有些事还得自己拿笔写下来才想得明白。",
      end: "所以我在听记里留下时间戳。哪天我想改主意，还能找到当时让我停下来的那句话。",
      cta: "看看我用的工具",
    },
    en: {
      question: "What’s left for me to write?",
      subject: "Tools and thought",
      lead: "I’m happy to let software transcribe a podcast, mark timestamps and find related notes. But which line deserves to open the piece?",
      article:
        "I wrote about how AI changed the way I collect knowledge. The tools bring the pieces together. Writing begins when I pick a question to pursue.",
      story:
        "One host found that letting AI search the literature freed up attention for the question itself. Some ideas only made sense once he wrote them down by hand.",
      end: "That’s why I keep the timestamps. If I ever change my mind, I can go back to the sentence that first made me pause.",
      cta: "Explore my tools",
    },
  },
];

type Posts = Awaited<ReturnType<typeof getSortedPosts>>;
export function postByFile(posts: Posts, file: string) {
  return posts.find((post) => post.filePath?.endsWith("/" + file + ".md"));
}

export async function getWalks(lang: Lang, posts?: Posts) {
  const published = posts ?? (await getSortedPosts(lang));
  return stories.flatMap((item) => {
    const post = postByFile(published, item.file);
    const episode = episodes.find((e) => e.slug === item.episode);
    const reading = episode?.reading;
    // A withdrawn note must also disappear from home and related pages.
    if (!episode || !reading || !post) return [];
    const index = reading.moments.findIndex((m) => m.time === item.time);
    if (index < 0) return [];
    return [
      {
        ...item[lang],
        slug: item.slug,
        code: item.code,
        show: showFor(episode),
        episode,
        moments: reading.moments,
        index,
        url: "/" + lang + "/walks/" + item.slug + "/",
        noteUrl: "/" + lang + "/listening/episodes/" + episode.slug + "/",
        postTitle: post.data.title,
        postUrl: "/" + lang + getPath(post.id, post.filePath) + "/",
        dest: "/" + lang + "/" + item.dest,
      },
    ];
  });
}
export type Walk = Awaited<ReturnType<typeof getWalks>>[number];

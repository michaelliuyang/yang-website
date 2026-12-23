/**
 * English translation dictionary
 */

export default {
  // Navigation
  nav: {
    main_navigation: "Main navigation",
    projects: "Projects",
    uses: "Uses",
    skip_to_content: "Skip to content",
    open_menu: "Open Menu",
    close_menu: "Close Menu",
    posts: "Posts",
    tags: "Tags",
    about: "About",
    archives: "Archives",
    search: "Search",
    toggle_theme: "Toggles light & dark",
  },

  // Language switcher
  language: {
    select: "Select language",
    current: "Language: {language}",
  },

  // Home page
  home: {
    greeting: "YANG",
    rss_feed: "RSS Feed",
    description:
      "🧑‍💻 Head of R&D for an Education SaaS Product｜💪 Focused on productivity tools, AI workflows, and digital life practices｜🐶 An ordinary working professional — one kid, one dog",
    read_blog: "Read the blog posts or check",
    readme: "README",
    for_more_info: "for more info.",
    social_links: "Social Links",
    featured: "Featured",
    recent_posts: "Recent Posts",
    all_posts: "All Posts",
  },

  // Pagination
  pagination: {
    prev: "Prev",
    next: "Next",
  },

  // Post details
  post: {
    updated: "Updated",
    previous: "Previous Post",
    next: "Next Post",
    copy: "Copy",
    copied: "Copied",
    edit: "Edit page",
    back_to_top: "Back To Top",
    share: "Share this post on",
    go_back: "Go back",
  },

  // Breadcrumb
  breadcrumb: {
    home: "Home",
    posts: "Posts",
    posts_page: "Posts (page {page})",
    page: "page {page}",
  },

  // Page titles and descriptions
  pages: {
    posts: {
      title: "Posts",
      desc: "All the articles I've posted.",
      description: "All the articles I've posted.",
    },
    tags: {
      title: "Tags",
      desc: "All the tags used in posts.",
      description: "All the tags used in posts.",
    },
    tag: {
      title: "Tag",
      description: 'All the articles with the tag "{tag}".',
    },
    archives: {
      title: "Archives",
      desc: "All the articles I've archived.",
      description: "All the articles I've archived.",
    },
    search: {
      title: "Search",
      desc: "Search any article",
      description: "Search any article...",
      placeholder: "Search articles...",
      dev_warning:
        "DEV mode Warning! Search functionality is only available in production build. Run",
      dev_command: "pnpm run build",
      error: "Search could not load. Refresh the page and try again.",
    },
    404: {
      title: "Page Not Found",
      desc: "Sorry, the page you're looking for cannot be found.",
      back_home: "Go back home",
    },
  },

  // Month names (accessible by index 0-11)
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],

  // Footer
  footer: {
    copyright: "Copyright ©",
    all_rights_reserved: "All rights reserved.",
  },

  // RSS
  rss: {
    title: "RSS Feed",
    desc: "Subscribe to get the latest posts",
  },

  // Common
  common: {
    by: "by",
    in: "in",
    on: "on",
    minute: "minute",
    minutes: "minutes",
    read: "read",
  },
} as const;

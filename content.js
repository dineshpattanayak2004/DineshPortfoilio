/* ============================================================
   All hero copy lives here — edit text freely without touching
   animation logic (script.js) or presentation (styles.css).
   index.html carries the same strings as a no-JS fallback.
   ============================================================ */
const heroContent = {
  nav: [
    { label: "Work", href: "#work", active: true },
    { label: "About", href: "#section-03" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#method" },
    { label: "Contact", href: "#contact" },
  ],

  cta: { label: "Let’s Talk", href: "#contact" },

  headline: "Dinesh",
  role: ["Aesthetic", "Frontend Developer"],
  meta: ["Web", "App", "Code"],

  notification: {
    name: "Dinesh",
    time: "now",
    lead: "Aesthetic",
    message: "frontend developer — building clean code and digital solutions.",
  },

  section2: {
    sideLeft: ["© 2026 Dinesh • Crafted with purpose", "Solutions."],
    sideRight: ["Passion.", "Creativity."],
  },

  /* My Works — the immersive chapter builds itself from this array.
     Images are optional; entries without one use an abstract placeholder.
     `teaser: true` cards are decorative edge slices only. */
  works: {
    brand: "© 2026 Dinesh • Crafted with purpose",
    projects: [
      { key: "trackify", name: "Trackify CRM", img: "assets/work-trackify-crm.png", w: 1596, h: 768, mark: "CRM", accent: "#ff7043",
        liveUrl: "https://trackify-beryl-alpha.vercel.app/",
        cat: "CRM · Full Stack", stack: ["React", "Express.js", "Node.js", "MongoDB", "SQLite"],
        title: "A full-stack CRM to organize customer records, track leads, and manage sales workflows in one place.",
        caseStudy: {
          challenge: "How can teams scan revenue, new leads, and role-specific entry points without jumping between disconnected screens?",
          approach: "A role-aware CRM dashboard concept brings User, Admin, and Distributor entry points together with revenue, lead, and AI-agent status.",
          highlights: ["User, Admin, and Distributor entry points", "Revenue and new-lead summary cards", "AI agent status panel"],
        } },
      { key: "velora", name: "Velora AI Assistant", img: "assets/work-velora-ai-assistant.png", w: 1612, h: 768, mark: "AI", accent: "#9b8cff",
        liveUrl: "https://velorachatbot.vercel.app/",
        cat: "AI · Assistant", stack: ["React.js", "Python", "Gemini API"],
        title: "An AI assistant combining a React interface, Python services, and Gemini API for conversational support.",
        caseStudy: {
          challenge: "How can users find chat, AI agents, and saved context easily within one workspace?",
          approach: "A command-center interface organizes Dashboard, Chat, AI Agents, Settings, and Memory Bank, backed by React, Python, and Gemini API.",
          highlights: ["Dedicated Chat and AI Agents sections", "Memory Bank area for saved context", "Desktop command-center dashboard"],
        } },
      { key: "hotel-bill-generator", name: "Hotel Bill Generator", img: "assets/work-hotel-bill-generator.png", w: 1605, h: 768, mark: "BILL", accent: "#55c8a4",
        liveUrl: "https://hotelbill-pi.vercel.app/",
        cat: "Web App · Hospitality", stack: ["HTML5", "CSS3", "JavaScript"],
        title: "A browser-based tool for creating clear, itemized hotel bills with a simple input-to-invoice workflow.",
        caseStudy: {
          challenge: "How can hotel booking details and bill totals be entered and reviewed quickly?",
          approach: "A booking form captures guest details, room selection, and stay length; a confirmation panel summarizes the booking amount, GST, and total.",
          highlights: ["Guest and contact detail form", "Room type and stay-length selection", "Booking confirmation with GST and total"],
        } },
    ],
  },

  /* ---- BIG ROBOT section (the original large Nexbot experience) ----
     All copy is editable here; the 3D and the scroll journey never
     touch these strings. */
  bigRobot: {
    labels: { left: "Computer Science Student", right: "Software · Creative Technology" },
    eyebrow: "( 05 · The Mind )",
    titleLines: ["I build software that", "looks as good as it works."],
    description: "I like understanding what’s underneath the interface — then finding a better way to build it.",
    hint: "Scroll to move through the ideas.",

    /* the panels that travel through the 3D space — add or edit freely */
    techIdeas: [
      {
        no: "01",
        title: "AI & Intelligent Systems",
        description: "Exploring how software can become more adaptive, useful and intelligent.",
        tags: ["AI", "Machine Learning", "LLMs", "Automation", "Experimentation"],
      },
      {
        no: "02",
        title: "Software & Systems",
        description: "Understanding how individual pieces become systems that actually work together.",
        tags: ["Algorithms", "Architecture", "APIs", "Databases", "Web", "System Design"],
      },
    ],

  },

  /* ---- EDITORIAL / SKILLS section (scroll-choreographed) ----
     The statement enters from the left, the skills from the right,
     one item at a time. Copy only — the timeline lives in script.js. */
  editorial: {
    eyebrow: "( 06 · The Method )",
    statement: ["Code is my medium.", "Curiosity is my engine."],
    note: "I’m interested in what happens when technical thinking meets good design.",
    skills: {
      title: "I Work With",
      groups: [
        { name: "Languages", items: ["JavaScript", "Python", "Java", "C / C++", "PHP"] },
        { name: "Web", items: ["HTML", "CSS", "React", "Next.js", "Responsive Design"] },
        { name: "Tools", items: ["Git", "GitHub", "Figma", "VS Code"] },
        { name: "Databases", items: ["MySQL", "Oracle SQL"] },
        { name: "AI Tools", items: ["Claude", "ChatGPT", "Antigravity", "Google AI Studio", "Microsoft 365 Copilot", "GitHub Copilot"] },
      ],
    },
    mindset: {
      title: "Learn → Build → Break → Improve",
      lines: [
        "I learn by building.",
        "I build by experimenting.",
        "I experiment by breaking things.",
        "And I improve by understanding why they broke.",
      ],
    },
    exploring: {
      title: "Currently Exploring",
      items: [
        "Building better web experiences",
        "Learning system design",
        "Experimenting with AI",
        "Understanding software architecture",
        "Creating interactive interfaces",
      ],
    },
    ending: { lines: ["Still learning.", "Still building.", "Still curious."], note: "And probably always will be." },
  },

  /* ---- SMALL ROBOT section (its own minimal chapter) ---- */
  smallRobot: {
    eyebrow: "( 06 · Still Curious )",
    titleLines: ["Always looking", "for the next thing."],
    description: "A small machine, quietly paying attention — the way I try to.",
    note: "Move your cursor · it follows",
  },

  /* ---- FOOTER ----
     Edit freely. `social` is empty on purpose: add entries like
     { label: "GitHub", href: "https://github.com/..." } and they
     appear automatically. Remove `email` if you would rather not
     publish an address. */
  footer: {
    eyebrow: "( 07 \u00b7 Contact )",
    headline: ["Let\u2019s build", "something good."],
    line: "Open to internships, freelance work and interesting problems.",
    email: "dineshpattanayak0704@gmail.com",
    emailLabel: "Say hello",
    columns: [
      {
        title: "Sections",
        items: [
          { label: "Hero", href: "#top" },
          { label: "Creative", href: "#work" },
          { label: "About", href: "#section-03" },
          { label: "Selected Works", href: "#projects" },
          { label: "The Mind", href: "#think" },
        ],
      },
      {
        title: "Method",
        items: [
          { label: "How I think", href: "#method" },
          { label: "What I work with", href: "#method" },
          { label: "Currently exploring", href: "#method" },
          { label: "Still curious", href: "#curious" },
        ],
      },
    ],
    social: [],
    legal: "\u00a9 2026 Dinesh \u2022 Crafted with purpose",
    note: "Built with code and curiosity.",
    backToTop: "Back to top",
  },

  /* About Me chapter — replace these placeholder strings with the final copy. */
  about: {
    boxes: {
      who:   { title: "Who I Am",   sub: "Dinesh — aesthetic frontend developer." },
      what:  { title: "What I Do",  sub: "Web · App · Code" },
      think: { title: "How I Think", sub: "Idea · Design · Develop · Deploy · Impact" },
    },
    views: {
      who: {
        eyebrow: "01 — Who I Am",
        head: "Dinesh",
        text: [
          "I'm a Frontend Developer passionate about transforming ideas into engaging, intuitive, and visually appealing digital experiences. I enjoy building modern, responsive websites that combine thoughtful design with smooth functionality.",
          "With a strong interest in web development, I work with HTML, CSS, JavaScript, Bootstrap, and React to create clean, structured, and user-friendly interfaces. I believe great websites are not just about how they look, but also about how they feel and perform.",
          "I love exploring new technologies, solving problems, and continuously improving my skills to stay up to date with the evolving world of web development.",
          "I'm always eager to take on new challenges, learn through real-world projects, and turn creative concepts into meaningful digital solutions.",
        ],
      },
      what: {
        eyebrow: "02 — What I Do",
        head: "Code Into Solutions.",
        text: "Where code meets creative thinking — web, apps, systems, APIs, AI and automation. Built with passion, driven by creativity.",
      },
      think: {
        eyebrow: "03 — How I Think",
        head: "Idea to Impact",
        text: "Idea · Design · Develop · Deploy · Impact.",
      },
    },
  },
};

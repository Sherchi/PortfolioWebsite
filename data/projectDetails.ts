export type ProjectId = "intellijoint" | "discordquest" | "lumi";

type ProjectDetail = {
  id: ProjectId;
  title: string;
  category: string;
  role: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number; caption?: string };
  sections: Array<{ title: string; description?: string; items?: string[] }>;
  technologies: string;
  links?: Array<{ label: string; href: string }>;
};

export const projectDetails: ProjectDetail[] = [
  {
    id: "intellijoint",
    title: "Intellijoint VIEW",
    category: "Professional work · Medical software",
    role: "Full-stack development · Intellijoint Surgical · 2022–2023",
    summary:
      "A preoperative planning web application that helps surgeons visualize and plan hip and knee replacement procedures, including implant options and surgical approaches.",
    image: {
      src: "/Images/IntellijointViewPic.png",
      alt: "Intellijoint VIEW showing anatomical landmarks in a surgical planning workflow.",
      width: 1329,
      height: 749,
    },
    sections: [
      {
        title: "My contribution",
        items: [
          "Developed frontend and backend features using React, Java, Spring, and REST APIs.",
          "Designed and implemented case sharing and permission-based access for surgical planning data.",
          "Implemented concurrent-access functionality for workflows involving multiple users.",
          "Added API rate limits, request-size limits, and application-security protections.",
        ],
      },
      {
        title: "Testing and collaboration",
        description:
          "Created and maintained automated frontend and backend tests using Jest and Spring testing tools. Worked with other developers to implement features, investigate bugs, and reduce regressions.",
      },
    ],
    technologies: "React / Java / Spring / REST APIs / SQL / Jest",
  },
  {
    id: "discordquest",
    title: "DiscordQuest",
    category: "Personal project · Discord bot",
    role: "Personal project · TypeScript game engine and Discord bot development",
    summary:
      "An idle RPG bot that brings Progress Quest’s automatic adventures and absurd equipment to Discord, with a shared guild for each server. The project combines a TypeScript game simulation, persistent character and guild state, offline catch-up, and interactive Discord commands. Players create a character and check in whenever they like while their adventures contribute to the guild’s progress.",
    image: {
      src: "/projects/discordquest/progress-quest.png",
      alt: "The original Progress Quest interface, showing character stats, equipment, inventory, and automated quest progress—the inspiration for DiscordQuest.",
      width: 595,
      height: 386,
      caption: "The original Progress Quest, created by Eric Fredricksen. Shown as the inspiration for DiscordQuest.",
    },
    sections: [
      {
        title: "Adapting Progress Quest for Discord",
        description:
          "The project adapts Progress Quest’s character creation, progression rules, and game content into a typed TypeScript game layer, then adds multiplayer guild progression and a Discord interface. The aim is a low-maintenance game that gives a server something to build together without requiring constant attention.",
        items: [
          "Each player has a separate character in each server, with a chosen name, race, and class, rolled attributes, equipment, inventory, spells, and personal quests.",
          "The simulation handles combat, loot, inventory capacity, selling items, equipment rewards, spell progression, and leveling automatically.",
        ],
      },
      {
        title: "Shared guild quests and upgrade projects",
        description:
          "Each Discord server becomes a guild, and creating a character joins that guild automatically. Members earn contribution points based on their highest primary attribute and the guild’s level, connecting personal progression to shared goals.",
        items: [
          "Guilds work through 100 opening quests before continuing with generated names assembled from templates and word tables. Quest completion raises the guild’s level, and new quest targets scale with it.",
          "Guild Workshop and Questionable Tavern upgrade projects progress alongside the active quest and record completed ranks. Excess quest progress carries into the next quest.",
          "Guild pages show the active quest, contribution rate, upgrade projects, member characters, and their cumulative contributions.",
        ],
      },
      {
        title: "Offline progress and repeatable simulation",
        description:
          "Progress is calculated from elapsed time when a command or refresh requests current data. A shared coordinator advances every member and the guild together, including time spent away or while the bot was offline.",
        items: [
          "The engine advances to the next character activity, quest completion, or project completion so changes to contribution rates take effect in sequence.",
          "Each character saves its own random-number generator state, preserving its future outcomes across restarts and differently sized simulation updates.",
          "Step and time budgets bound long catch-ups. Partial progress is saved so a later request can resume from the last simulated timestamp.",
        ],
      },
      {
        title: "Persistence and concurrent commands",
        description:
          "A repository layer stores each guild and its members together in a versioned JSON snapshot. Per-guild operation queues serialize updates within a single bot process, keeping overlapping commands from overwriting one another’s changes.",
        items: [
          "Runtime validation checks loaded and saved state. Corrupt or unsupported saves are reported without replacing the existing data.",
          "Snapshots are written to a temporary file and renamed into place after a successful operation. Failed operations leave the previous snapshot intact.",
        ],
      },
      {
        title: "Discord commands and interactive pages",
        items: [
          "/create provides race and class autocomplete; /character shows personal progress; /guild shows the shared guild; and /upgrade starts a guild project.",
          "Character and guild information is split into embeds with Previous, Next, and Refresh buttons. Large inventories and spell lists are divided into pages that fit Discord’s message limits.",
          "Page navigation reuses the displayed snapshot, while Refresh requests current progress. Controls are tied to the opening user, server, and message, and sessions expire after inactivity.",
        ],
      },
      {
        title: "Architecture and automated checks",
        description:
          "Typed game state, progression logic, service APIs, file storage, and Discord commands and views are separated so the simulation can be exercised without connecting to Discord. Clocks, random seeds, and storage dependencies can be supplied to make tests repeatable.",
        items: [
          "Simulation tests compare large and partitioned updates, check independent character random streams, and cover activity and quest completion boundaries.",
          "Service and interaction tests cover restart recovery, duplicate character creation, concurrent requests, corrupt saves, guild contributions, pagination ownership, and expired controls.",
        ],
      },
    ],
    technologies: "TypeScript / Node.js / discord.js / JSON persistence / Node.js test runner",
    links: [
      { label: "View DiscordQuest on GitHub", href: "https://github.com/Sherchi/DiscordQuest" },
      { label: "Original Progress Quest", href: "https://progressquest.com/" },
    ],
  },
  {
    id: "lumi",
    title: "Project Lumi",
    category: "Community project · Frontend & deployment",
    role: "Collaborative project with developers and event organizers",
    summary:
      "A website for an Eternal Return community event, bringing player rankings, content creator profiles, and community activities together in one place. The event aimed to increase player engagement and visibility for creators across the western audience.",
    image: {
      src: "/Images/ERWebsite.png",
      alt: "Project Lumi's Coastal Clash event website with event information and community links.",
      width: 823,
      height: 720,
    },
    sections: [
      {
        title: "What the project included",
        items: [
          "A leaderboard showing player statistics and rankings using the game's public API.",
          "Content creator profiles and links to help the community discover creators.",
          "User-submitted missions, community voting, and mission tracking during the event.",
        ],
      },
      {
        title: "My contribution",
        items: [
          "Worked with a small team of developers and event organizers on the community website.",
          "Focused on frontend implementation with TypeScript, Next.js, and React.",
          "Helped deploy the application on AWS EC2 and reviewed backend API integration.",
        ],
      },
    ],
    technologies: "TypeScript / Next.js / React / Python / REST APIs / AWS EC2 / Git",
  },
];

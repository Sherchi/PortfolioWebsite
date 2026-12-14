import type { ProjectId } from "./projectDetails";

export type ProjectPreview = {
  id: string;
  title: string;
  category: string;
  deck?: string;
  description: string;
  technologies: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
    fit: "contain" | "cover";
  };
  action:
    | { label: string; href: string; projectId?: never }
    | { label: string; projectId: ProjectId; href?: never };
};

export const projectPreviews: ProjectPreview[] = [
  {
    id: "ota-sentinel",
    title: "OTA-Sentinel",
    category: "Research · Automotive security",
    deck: "A signed update can still contain suspicious files.",
    description:
      "For my master’s research, I built a framework to screen files inside automotive software updates using static analysis and unsupervised learning. I evaluated it across Linux-based infotainment systems and Android Automotive, including how well models transfer between them.",
    technologies: "Python / TensorFlow / scikit-learn",
    image: {
      src: "/projects/ota-sentinel/Pathway.png",
      alt: "Automotive update workflow: an OEM signs the update, the vehicle verifies it, and OTA-Sentinel screens its files before continuing or quarantining them.",
      width: 909,
      height: 533,
      caption: "Where screening fits: after update verification, before installation.",
      fit: "contain",
    },
    action: { label: "Read the research", href: "/research" },
  },
  {
    id: "intellijoint",
    title: "Intellijoint VIEW",
    category: "Professional work · Medical software",
    description:
      "I worked on case sharing, permissions, concurrent access, and API protections in a surgical planning application built with React, Java, and Spring.",
    technologies: "React / Java / Spring / SQL",
    image: {
      src: "/Images/IntellijointViewPic.png",
      alt: "Intellijoint VIEW showing anatomical landmarks in a surgical planning workflow.",
      width: 1329,
      height: 749,
      caption: "Intellijoint VIEW, a preoperative planning application.",
      fit: "cover",
    },
    action: { label: "About my contribution", projectId: "intellijoint" },
  },
  {
    id: "discordquest",
    title: "DiscordQuest",
    category: "Personal project · Discord bot",
    deck: "An idle adventure for your Discord server.",
    description:
      "I built an idle RPG bot as an homage to Progress Quest. Characters automatically fight monsters, collect loot, learn spells, and level up, while each server’s guild works toward shared quests and upgrades. Saved progress catches up between check-ins.",
    technologies: "TypeScript / Node.js / discord.js",
    image: {
      src: "/projects/discordquest/progress-quest.png",
      alt: "The original Progress Quest interface, showing character stats, equipment, inventory, and automated quest progress—the inspiration for DiscordQuest.",
      width: 595,
      height: 386,
      caption: "The original Progress Quest, the inspiration for DiscordQuest.",
      fit: "contain",
    },
    action: { label: "About the bot", projectId: "discordquest" },
  },
  {
    id: "lumi",
    title: "Project Lumi",
    category: "Community project · Frontend & deployment",
    description:
      "A website for an Eternal Return community event, bringing together player rankings, creator profiles, and community missions. I worked with developers and event organizers on the frontend, deployment, and backend API integration.",
    technologies: "TypeScript / Next.js / Python / AWS EC2",
    image: {
      src: "/Images/ERWebsite.png",
      alt: "Project Lumi’s Coastal Clash event website, with event information and links to the leaderboard and community activities.",
      width: 823,
      height: 720,
      caption: "The Coastal Clash event website.",
      fit: "cover",
    },
    action: { label: "About the project", projectId: "lumi" },
  },
];

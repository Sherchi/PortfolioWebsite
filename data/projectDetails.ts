export type ProjectId = "intellijoint" | "lumi";

type ProjectDetail = {
  id: ProjectId;
  title: string;
  category: string;
  role: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
  sections: Array<{ title: string; description?: string; items?: string[] }>;
  technologies: string;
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

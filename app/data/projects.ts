export type Project = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "stocksavvy",
    name: "StockSavvy",
    emoji: "📦",
    description:
      "AI-augmented inventory platform for SMBs with demand forecasting and simulated vendor negotiation.",
    stack: ["NestJS", "PostgreSQL", "Redis", "BullMQ", "React", "Docker"],
    github: "https://github.com/Youssefshaheen63/stocksavvy",
  },
  {
    id: "nexus",
    name: "Nexus",
    emoji: "💬",
    description:
      "Team collaboration app combining Kanban boards, real-time chat and calendar scheduling.",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO"],
    github: "https://github.com/Youssefshaheen63/nexus",
  },
  {
    id: "food",
    name: "Food Delivery",
    emoji: "🍔",
    description:
      "Food ordering app with menu browsing, cart and order tracking.",
    stack: ["React", "Redux Toolkit", "Firebase"],
    github: "https://github.com/Youssefshaheen63/food-delivery",
  },
];

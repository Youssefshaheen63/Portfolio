import type { IconType } from "react-icons";
import { FaJava, FaHtml5, FaCss3Alt, FaServer, FaPaw } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiGnubash,
  SiSass,
  SiBootstrap,
  SiTailwindcss,
  SiDaisyui,
  SiReact,
  SiRedux,
  SiAngular,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiLaravel,
  SiSocketdotio,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiFirebase,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
} from "react-icons/si";

export type Level = 1 | 2 | 3 | 4 | 5;
export type Skill = { name: string; level: Level; Icon: IconType };
export type SkillGroup = { id: string; label: string; skills: Skill[] };

export const levelLabels: Record<Level, string> = {
  1: "Basics",
  2: "Familiar",
  3: "Comfortable",
  4: "Strong",
  5: "Main stack",
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "TypeScript", level: 5, Icon: SiTypescript },
      { name: "JavaScript", level: 4, Icon: SiJavascript },
      { name: "Python", level: 3, Icon: SiPython },
      { name: "Java", level: 2, Icon: FaJava },
      { name: "C++", level: 2, Icon: SiCplusplus },
      { name: "Bash", level: 2, Icon: SiGnubash },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "React.js", level: 5, Icon: SiReact },
      { name: "HTML5", level: 4, Icon: FaHtml5 },
      { name: "CSS3", level: 4, Icon: FaCss3Alt },
      { name: "Tailwind CSS", level: 4, Icon: SiTailwindcss },
      { name: "Redux", level: 3, Icon: SiRedux },
      { name: "Zustand", level: 3, Icon: FaPaw },
      { name: "SASS", level: 3, Icon: SiSass },
      { name: "Bootstrap", level: 3, Icon: SiBootstrap },
      { name: "DaisyUI", level: 3, Icon: SiDaisyui },
      { name: "Angular", level: 2, Icon: SiAngular },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "NestJS", level: 5, Icon: SiNestjs },
      { name: "REST APIs", level: 5, Icon: FaServer },
      { name: "Node.js", level: 4, Icon: SiNodedotjs },
      { name: "Express.js", level: 4, Icon: SiExpress },
      { name: "Socket.IO", level: 3, Icon: SiSocketdotio },
      { name: "Laravel", level: 2, Icon: SiLaravel },
    ],
  },
  {
    id: "database",
    label: "Database",
    skills: [
      { name: "PostgreSQL", level: 5, Icon: SiPostgresql },
      { name: "Redis", level: 5, Icon: SiRedis },
      { name: "MongoDB", level: 3, Icon: SiMongodb },
      { name: "Mongoose", level: 3, Icon: SiMongoose },
      { name: "MySQL", level: 3, Icon: SiMysql },
      { name: "Firebase", level: 3, Icon: SiFirebase },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    skills: [
      { name: "Docker", level: 5, Icon: SiDocker },
      { name: "Git", level: 4, Icon: SiGit },
      { name: "GitHub", level: 4, Icon: SiGithub },
      { name: "Postman", level: 4, Icon: SiPostman },
      { name: "VS Code", level: 4, Icon: VscVscode },
    ],
  },
];

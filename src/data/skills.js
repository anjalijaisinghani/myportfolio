import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiBootstrap,
  SiSpringboot,
  SiNodedotjs,
  SiMysql,
  SiSqlite,
  SiGit,
  SiGithub,
} from "react-icons/si";

import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaChartBar,
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";
export const skills = [
  {
    category: "Programming Languages",
    items: [
     { name: "Java", icon: FaJava, color: "#f44336" },
{ name: "Python", icon: FaPython, color: "#ffeb3b" },
{ name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
{ name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
    ],
  },
  {
    category: "Frontend Technologies",
    items: [
      { name: "HTML", icon: FaHtml5, color: "#e34f26"},
      { name: "CSS", icon: FaCss3Alt, color: "#1572b6"},
{ name: "React", icon: SiReact, color: "#61dafb" },
{ name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
    ],
  },
  {
    category: "Backend Technologies",
    items: [
{ name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
{ name: "Node.js", icon: SiNodedotjs, color: "#3c873a" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", icon: SiMysql, color: "#00758f" },
{ name: "SQLite", icon: SiSqlite, color: "#003b57" },
    ],
  },
  {
    category: "Data Visualization",
    items: [
      { name: "Power BI", icon: FaChartBar, color: "#f2c811"},
      { name: "Tableau", icon: FaChartBar, color: "#1f77b4"},
    ],
  },
  {
    category: "Developer Tools",
    items: [
{ name: "Git", icon: SiGit, color: "#f05032" },
{ name: "GitHub", icon: SiGithub, color: "#ffffff" },
{ name: "VS Code", icon: VscVscode, color: "#007acc" },
    ],
  },
];

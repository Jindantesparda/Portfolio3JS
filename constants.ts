
import { Project, EducationItem, Language, Skill } from './types';

export const SOCIALS = {
  facebook: "https://www.facebook.com/munyaradzi.mzite.5",
  twitter: "https://twitter.com/Jindantesparda",
  dribbble: "https://dribbble.com/",
  linkedin: "https://www.linkedin.com/in/munyaradzi-mzite-1499b3202/",
  instagram: "https://www.instagram.com/sssensationall/",
  github: "https://github.com/Jindantesparda"
};

export const PROGRAMMING_PROJECTS: Project[] = [
  {
    title: "Braille Eyes",
    description: "An innovative sound-based vision augmentation system for the visually impaired. Uses depth cameras to determine obstacle position/proximity. Won Silver at POTRAZ Innovation Expo 2025. Featured on national news (ZBC).",
    date: "2025 - Present",
    type: "programming",
    tech: ["Computer Vision", "AI", "Hardware"],
    link: "https://github.com/Jindantesparda"
  },
  {
    title: "Offline Payment Software",
    description: "Developed for ZB Bank Fintech Hackathon. Enables payments via QR codes, NFC, or Bluetooth without active internet connection.",
    date: "2025",
    type: "programming",
    tech: ["NFC", "Bluetooth", "Fintech"],
    link: "https://github.com/Jindantesparda"
  },
  {
    title: "Game Development",
    description: "Experience in Game development and machine learning implementation in gaming environments.",
    date: "2020 - Present",
    type: "programming",
    tech: ["C#", "Unity", "ML Agents"],
  },
  {
    title: "Web Developer Portfolio",
    description: "Experience creating solid, responsive websites using modern web technologies.",
    date: "2023 - Present",
    type: "programming",
    tech: ["HTML/CSS", "JavaScript", "React"],
  }
];

export const CG_PROJECTS: Project[] = [
  // Carousel / Featured Items
  { title: "3D Character Demo", date: "2025", type: "cg", videoId: "gv0LeXxknWw", description: "Latest character animation showcase." },
  { title: "Walking on Water", date: "2024", type: "cg", videoId: "Bff8k2b6Pao", description: "Physics and animation test." },
  { title: "Gabe Guck Drop", date: "2025", type: "cg", videoId: "mNf3xePn-LA", description: "Latest Gabe character animation." },
  { title: "Elevator", date: "2023", type: "cg", videoId: "LpKz78ZzPkk", description: "Elevator scene animation." },
  
  // General Gallery
  { title: "Bvumba Mist Advert", date: "Nov 2024", type: "cg", videoId: "KcCD5H2ucf0", description: "Bottled water commercial visualization." },
  { title: "Ona Natural Oils", date: "Jan 2022", type: "cg", videoId: "F4MqL3jv_6Q", description: "Product visualization for beauty cream." },
  { title: "2D Animation Run", date: "June 2022", type: "cg", videoId: "dLEk9eDhq9I", description: "2D animation of model running in a room." },
  { title: "Subway Scene", date: "Aug 2023", type: "cg", videoId: "ZIHAZ_EjHpU", description: "Atmospheric environment design." },
  { title: "Gabe Guckdrop (Legacy)", date: "July 2022", type: "cg", videoId: "bZJsPfPPHG0", description: "Stylized character work." },
  { title: "Studio Room", date: "Oct 2023", type: "cg", videoId: "6Tl7AE5HOb8", description: "Interior lighting and modeling study." },
  { title: "2D Head Turn", date: "Jan 2023", type: "cg", videoId: "51k3zmcS5DM", description: "2D Animation study." },
  { title: "Bar Scene WIP", date: "Apr 2024", type: "cg", videoId: "V2OCazkydRE", description: "Complex environment blocking." },
  { title: "Beers Scene WIP", date: "June 2024", type: "cg", videoId: "X1zeAMTG8Xw", description: "Scene work in progress." },
];

export const EDUCATION: EducationItem[] = [
  { period: "2022-2026", title: "B.Sc Computer Science", institution: "Africa University" },
  { period: "2025", title: "Intro to Cybersecurity", institution: "Cisco" },
  { period: "2025", title: "Building with AI", institution: "Saylor Academy" },
  { period: "2025", title: "Intro to Python", institution: "Saylor Academy" },
  { period: "2024", title: "Information Security", institution: "Saylor Academy" },
];

export const SKILLS: Skill[] = [
  { name: "C#", category: "tech" },
  { name: "Python", category: "tech" },
  { name: "HTML & CSS", category: "tech" },
  { name: "Blender 3D", category: "art" },
  { name: "2D Animation", category: "art" },
  { name: "Photoshop", category: "art" },
  { name: "Graphic Design", category: "art" },
];

export const LANGUAGES: Language[] = [
  { name: "English", level: "Fluent" },
  { name: "Shona", level: "Fluent" },
  { name: "French", level: "Beginner" },
];
    
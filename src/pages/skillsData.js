import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub
} from "react-icons/fa";

export const skillsData = [
  {
    id: "html5",
    name: "HTML5",
    icon: FaHtml5,
    desc: "Semantic & SEO friendly structure",
    overview: "HTML5 helps me build clean, meaningful page structures that are easy to maintain and better for search engines.",
    strengths: [
      "Creates semantic layouts using header, section, article, and footer tags.",
      "Builds accessible forms and well-structured content blocks.",
      "Improves SEO basics through clean document structure."
    ],
    tools: ["Semantic Tags", "Forms", "Tables", "Accessibility Basics"],
    projects: ["Portfolio Website", "Landing Pages", "Responsive UI Layouts"]
  },
  {
    id: "css3",
    name: "CSS3",
    icon: FaCss3Alt,
    desc: "Responsive & modern UI design",
    overview: "CSS3 is what I use to turn simple layouts into polished, responsive interfaces with spacing, color, and visual balance.",
    strengths: [
      "Builds responsive layouts for desktop, tablet, and mobile.",
      "Uses flexbox and grid for modern page alignment.",
      "Adds transitions, hover effects, and clean visual polish."
    ],
    tools: ["Flexbox", "Grid", "Animations", "Media Queries"],
    projects: ["Portfolio UI", "Product Cards", "Dashboard Layouts"]
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: FaJs,
    desc: "ES6+, DOM & logic building",
    overview: "JavaScript helps me make websites interactive by handling logic, events, conditions, loops, and dynamic UI behavior.",
    strengths: [
      "Uses ES6+ syntax such as arrow functions, destructuring, and modules.",
      "Builds interactive features using events and DOM logic.",
      "Handles app flow with arrays, objects, conditions, and reusable functions."
    ],
    tools: ["ES6+", "DOM", "Array Methods", "Events"],
    projects: ["Interactive Forms", "Filtering UI", "Dynamic Components"]
  },
  {
    id: "react",
    name: "React.js",
    icon: FaReact,
    desc: "Hooks, Router, Components",
    overview: "React is my main frontend library for building reusable components and scalable single-page applications.",
    strengths: [
      "Creates reusable components for clean UI architecture.",
      "Uses hooks like useState and useEffect for interactive pages.",
      "Works with routing and page-based navigation."
    ],
    tools: ["Components", "Hooks", "React Router", "Props"],
    projects: ["E-Commerce App", "Admin Dashboard", "Portfolio SPA"]
  },
  {
    id: "git",
    name: "Git",
    icon: FaGitAlt,
    desc: "Version control system",
    overview: "Git helps me manage code changes safely, keep project history, and work in an organized development flow.",
    strengths: [
      "Tracks project changes using commits.",
      "Uses branches to separate feature work cleanly.",
      "Helps manage code updates without losing previous versions."
    ],
    tools: ["Commit", "Branch", "Merge", "Pull"],
    projects: ["Team Practice Projects", "Portfolio Updates", "Feature Iterations"]
  },
  {
    id: "github",
    name: "GitHub",
    icon: FaGithub,
    desc: "Code hosting & collaboration",
    overview: "GitHub is where I store projects, share my code, and present my work in a portfolio-ready format.",
    strengths: [
      "Hosts repositories and keeps code accessible online.",
      "Helps share projects and collaborate with others.",
      "Makes it easier to showcase completed work professionally."
    ],
    tools: ["Repositories", "Push/Pull", "README", "Collaboration"],
    projects: ["Project Hosting", "Portfolio Showcase", "Code Sharing"]
  }
];

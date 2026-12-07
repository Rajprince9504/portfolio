export const profile = {
  name: "Prince Raj",
  email: "eprinceraj7695@gmail.com",
  github: "https://github.com/Rajprince9504",
  linkedin: "https://www.linkedin.com/in/prince-raj-11a97b214/",
  leetcode: "https://leetcode.com/u/Rajprince9504/",
resume: "https://drive.google.com/file/d/1_dwwxAn5rcfkiJlGDD7CIUvzAkip7mOE/view?usp=drive_link",
  siteUrl: "https://rajprinc3.netlify.app",
};

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  { group: "Programming languages", items: ["Java", "C", "JavaScript", "TypeScript"] },
  { group: "Frontend development", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js"] },
  { group: "Backend development", items: ["Node.js", "Express.js"] },
  { group: "Databases", items: ["MongoDB", "SQL"] },
  { group: "Developer tools", items: ["Git", "GitHub", "VS Code"] },
];

export const project = {
  title: "AI-powered travel recommendation system",
  summary:
    "A web application that turns a traveller's plain-text trip idea into place suggestions, map coordinates, and a drivable route in one place.",
  problem:
    "Planning a multi-stop trip usually means jumping between search results, maps, and route planners. This project brings place ideas, coordinates, and routing into a single flow.",
  github: "https://github.com/Rajprince9504",
  demo: "https://rajprinc3.netlify.app",
  flow: [
    {
      step: "Validate the request",
      tools: "Zod",
      detail: "Incoming requests and payloads are checked against schemas before processing.",
    },
    {
      step: "Recommend places",
      tools: "Mistral AI",
      detail: "Generates place suggestions tailored to the user's trip prompt.",
    },
    {
      step: "Resolve locations",
      tools: "Nominatim",
      detail: "Converts place names into geographic coordinates.",
    },
    {
      step: "Build the route",
      tools: "OSRM",
      detail: "Calculates a drivable route connecting the selected stops.",
    },
    {
      step: "Store and serve",
      tools: "MongoDB",
      detail: "Saves trip data and serves it cleanly on the client with TanStack Query.",
    },
  ],
  features: [
    "Prompt-based travel place suggestions",
    "Geocoding of place names into map coordinates",
    "Drivable route calculation across selected stops",
    "Schema-validated inputs and responses",
    "Cached client data fetching for smoother navigation",
  ],
  stack: ["Mistral AI", "OSRM", "Nominatim", "TanStack Query", "Zod", "MongoDB"],
};

export const leetcode = {
  count: "500+",
  summary:
    "Regular practice with data structures and algorithms, focusing on edge cases, clean logic, and time complexity before writing code.",
};
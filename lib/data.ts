/**
 * All editable content lives here.
 * Anything in [square brackets] or pointing at "your-username" is a placeholder.
 */
export const profile = {
  name: "Prince Raj",
  email: "eprinceraj7695@gmail.com",
  github: "https://github.com/Rajprince9504",
  linkedin: "https://www.linkedin.com/in/prince-raj-11a97b214/",
  leetcode: "https://leetcode.com/u/your-username",
  resume: "/resume.pdf",
  siteUrl: "https://your-domain.example",
};

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  { group: "Programming languages", items: ["Java", "C"] },
  { group: "Frontend development", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js"] },
  { group: "Backend development", items: ["Node.js", "Express.js"] },
  { group: "Databases", items: ["MongoDB", "SQL"] },
  { group: "Developer tools", items: ["Git", "GitHub", "VS Code"] },
];

export const project = {
  title: "AI-powered travel recommendation system",
  summary:
    "A web application that turns a traveller's request into place recommendations and a drivable route, combining a language model, geocoding and a routing engine.",
  problem:
    "[Edit to match your project] Planning a trip usually means moving between a search engine, a map and a routing tool. This project brings recommendations, locations and routes into one flow.",
  github: "https://github.com/your-username/your-repo",
  demo: "https://your-demo.example",
  flow: [
    { step: "Validate the request", tool: "Zod", detail: "Inputs and API payloads are checked against schemas before use." },
    { step: "Recommend places", tool: "Mistral AI", detail: "The model suggests places that fit the traveller's request." },
    { step: "Resolve locations", tool: "Nominatim", detail: "Place names are geocoded into coordinates." },
    { step: "Build the route", tool: "OSRM", detail: "The routing engine connects the chosen stops." },
    { step: "Store and serve", tool: "MongoDB", detail: "Application data is persisted; the client fetches it with TanStack Query." },
  ],
  features: [
    "AI-generated travel recommendations",
    "Geocoding of place names to map coordinates",
    "Route calculation between selected stops",
    "Schema-validated inputs and responses",
    "Cached, declarative data fetching on the client",
  ],
  stack: ["Mistral AI", "OSRM", "Nominatim", "TanStack Query", "Zod", "MongoDB"],
};

export const leetcode = { solved: "50+" };

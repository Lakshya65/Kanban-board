export const INITIAL_DATA = {
  tasks: {
    "task-1": { id: "task-1", title: "Design system setup", desc: "Create color tokens, typography scale, and component library foundations.", tag: "Design", priority: "high" },
    "task-2": { id: "task-2", title: "User auth flow", desc: "Implement Google OAuth login and session management with Firebase Auth.", tag: "Dev", priority: "high" },
    "task-3": { id: "task-3", title: "Landing page copy", desc: "Write headline, sub-copy, and CTA text for the marketing homepage.", tag: "Content", priority: "medium" },
    "task-4": { id: "task-4", title: "Responsive nav", desc: "Build mobile hamburger menu and desktop sticky navigation bar.", tag: "Dev", priority: "medium" },
    "task-5": { id: "task-5", title: "Onboarding wireframes", desc: "Sketch 3-step user onboarding flow and get stakeholder sign-off.", tag: "Design", priority: "low" },
    "task-6": { id: "task-6", title: "API rate limiting", desc: "Add request throttling and error handling on all external API calls.", tag: "Dev", priority: "high" },
    "task-7": { id: "task-7", title: "Write unit tests", desc: "Cover core utility functions and form validation with Jest.", tag: "Dev", priority: "low" },
    "task-8": { id: "task-8", title: "SEO meta tags", desc: "Add Open Graph and Twitter card meta tags to all public pages.", tag: "Content", priority: "medium" },
    "task-9": { id: "task-9", title: "Dark mode toggle", desc: "Implement system-preference-aware dark/light mode switcher.", tag: "Dev", priority: "low" },
  },
  columns: {
    "col-1": { id: "col-1", title: "Backlog", color: "#6366f1", taskIds: ["task-1", "task-3", "task-5"] },
    "col-2": { id: "col-2", title: "In Progress", color: "#f59e0b", taskIds: ["task-2", "task-4", "task-6"] },
    "col-3": { id: "col-3", title: "Review", color: "#8b5cf6", taskIds: ["task-8"] },
    "col-4": { id: "col-4", title: "Done", color: "#10b981", taskIds: ["task-7", "task-9"] },
  },
  columnOrder: ["col-1", "col-2", "col-3", "col-4"],
};

export const TAG_COLORS = {
  Design: { bg: "#1e1b4b", text: "#a5b4fc" },
  Dev:    { bg: "#1a2e1a", text: "#86efac" },
  Content:{ bg: "#2d1a0e", text: "#fdba74" },
};

export const PRIORITY_COLORS = {
  high:   { dot: "#f87171", label: "High" },
  medium: { dot: "#fbbf24", label: "Medium" },
  low:    { dot: "#6ee7b7", label: "Low" },
};

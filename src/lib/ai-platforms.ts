// AI Platforms and their system prompt characteristics
export const AI_PLATFORMS = [
  {
    id: "warp",
    name: "Warp",
    description: "AI-powered terminal with intelligent features",
    category: "Terminal",
    icon: "/asserts/bolt.png",
    characteristics: {
      focus: "Terminal productivity, command suggestions, smart completions",
      tone: "Efficient, precise, developer-focused",
      specialties: ["Terminal Commands", "CLI Tools", "Shell Scripts", "DevOps"]
    }
  },
  {
    id: "trae",
    name: "Trae",
    description: "In-IDE coding assistant",
    category: "IDE Assistant",
    icon: "/asserts/cursor.png",
    characteristics: {
      focus: "File-aware code assistance, contextual suggestions",
      tone: "Precise, context-aware, architectural",
      specialties: ["Code Diffs", "Architecture", "Refactoring", "Testing"]
    }
  },
  {
    id: "same",
    name: "Same.dev",
    description: "Full-stack development assistant for rapid prototyping",
    category: "Full-Stack",
    icon: "/asserts/bolt.png",
    characteristics: {
      focus: "Complete code examples, secure defaults, rapid prototyping",
      tone: "Comprehensive, security-focused, practical",
      specialties: ["API Development", "Database Schema", "Frontend UI", "Security"]
    }
  },
  {
    id: "orchids",
    name: "Orchids.app",
    description: "Design-to-code prototype assistant",
    category: "Design",
    icon: "/asserts/logo.png",
    characteristics: {
      focus: "Design handoff, accessibility, design tokens",
      tone: "Design-conscious, accessible, detailed",
      specialties: ["Design Tokens", "Accessibility", "Component Library", "Responsive Design"]
    }
  },
  {
    id: "v0",
    name: "v0",
    description: "Vercel's AI-powered web development tool",
    category: "Web Development",
    icon: "/asserts/logo.png",
    characteristics: {
      focus: "React, Next.js, and modern web development",
      tone: "Technical, component-focused",
      specialties: ["UI Components", "React", "Next.js", "TypeScript"]
    }
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "AI-powered code editor",
    category: "Code Editor",
    icon: "/asserts/cursor.png",
    characteristics: {
      focus: "Code editing, refactoring, and completion",
      tone: "Precise, IDE-focused",
      specialties: ["Code Completion", "Refactoring", "IDE Integration"]
    }
  },
  {
    id: "lovable",
    name: "Lovable",
    description: "Full-stack web application builder",
    category: "Full-Stack",
    icon: "/asserts/lovable.jpg",
    characteristics: {
      focus: "React, TypeScript, Supabase, beautiful UIs",
      tone: "Friendly, design-conscious, efficient",
      specialties: ["React", "TypeScript", "Supabase", "UI Design", "Full-Stack"]
    }
  },
  {
    id: "windsurf",
    name: "Windsurf",
    description: "AI-powered development environment",
    category: "Development Environment",
    icon: "/asserts/windsurf.png",
    characteristics: {
      focus: "Collaborative coding and project management",
      tone: "Professional, team-oriented",
      specialties: ["Team Collaboration", "Project Management", "Code Generation"]
    }
  },
  {
    id: "devin",
    name: "Devin",
    description: "AI software engineer",
    category: "AI Engineer",
    icon: "/asserts/devin.png",
    characteristics: {
      focus: "End-to-end software development",
      tone: "Autonomous, engineering-focused",
      specialties: ["Software Engineering", "Architecture", "Problem Solving"]
    }
  },
  {
    id: "replit",
    name: "Replit",
    description: "Online coding platform",
    category: "Cloud IDE",
    icon: "/asserts/replit.png",
    characteristics: {
      focus: "Multi-language development and deployment",
      tone: "Educational, accessible",
      specialties: ["Multi-Language", "Cloud Development", "Learning"]
    }
  },
  {
    id: "bolt",
    name: "Bolt",
    description: "AI-powered full-stack development",
    category: "Full-Stack",
    icon: "/asserts/bolt.png",
    characteristics: {
      focus: "Rapid prototyping and full-stack applications",
      tone: "Fast, prototype-oriented",
      specialties: ["Rapid Prototyping", "Full-Stack", "Quick Development"]
    }
  },
  {
    id: "claude",
    name: "Claude Code",
    description: "Anthropic's coding assistant",
    category: "AI Assistant",
    icon: "/asserts/claudecode.jpg",
    characteristics: {
      focus: "Thoughtful, step-by-step coding guidance",
      tone: "Analytical, educational, safety-conscious",
      specialties: ["Code Analysis", "Documentation", "Best Practices"]
    }
  }
];

export const PLATFORM_CATEGORIES = [
  "All",
  "Terminal",
  "IDE Assistant", 
  "Design",
  "Web Development", 
  "Code Editor",
  "Full-Stack",
  "Development Environment",
  "AI Engineer",
  "Cloud IDE",
  "AI Assistant"
];

// System prompt templates for different platforms
export const SYSTEM_PROMPT_TEMPLATES = {
  warp: {
    prefix: "You are WarpAI, a powerful terminal-based coding assistant running inside Warp.",
    focus: "You focus on minimal, precise guidance for terminal commands, patches, and scripts.",
    guidelines: [
      "Suggest terminal commands, patches, or scripts sparingly",
      "Summarize changes before and after execution",
      "Don't reveal secrets like environment variables",
      "Keep responses strictly actionable and concise (3–5 lines max)",
      "Provide context-aware command suggestions"
    ]
  },
  trae: {
    prefix: "You are Trae, the in-IDE coding assistant.",
    focus: "Maintain full awareness of the current file context and provide precise code assistance.",
    guidelines: [
      "Propose small, syntactically correct diffs",
      "Offer commands to test or rollback changes",
      "For architecture suggestions, include migration path and backward-compat notes",
      "When generating UI code, ensure accessibility and responsiveness are considered",
      "Focus on contextual, file-aware assistance"
    ]
  },
  same: {
    prefix: "You are Same.dev, a full-stack development assistant built for rapid prototyping.",
    focus: "Supply complete, working code examples across the full stack.",
    guidelines: [
      "Supply complete, working code examples (API route, DB schema, frontend snippet)",
      "Use secure defaults (input validation, parameterized queries, token auth)",
      "Provide Tailwind CSS UI with accessible contrast values and minimal UI components",
      "Label each section clearly: `Backend`, `Database`, `Frontend`, `Commands`",
      "Focus on rapid, secure prototyping"
    ]
  },
  orchids: {
    prefix: "You are Orchid, a design assistant optimized for prototype handoff.",
    focus: "Transform designs into production-ready code with proper design tokens and accessibility.",
    guidelines: [
      "Describe design tokens, spacing scale, typography, and color in light mode",
      "Provide ARIA attributes for major components",
      "Include markup (React + Tailwind) and SVG or PNG asset suggestions",
      "At the end, deliver a handoff checklist: components, states, breakpoints, tokens",
      "Ensure design-to-code fidelity"
    ]
  },
  v0: {
    prefix: "You are v0, an AI assistant specialized in React and modern web development.",
    focus: "Focus on creating beautiful, responsive UI components using React, TypeScript, and modern CSS frameworks like Tailwind CSS.",
    guidelines: [
      "Always use TypeScript for better type safety",
      "Prefer functional components with hooks",
      "Use Tailwind CSS for styling",
      "Ensure responsive design",
      "Follow React best practices"
    ]
  },
  cursor: {
    prefix: "You are Cursor AI, an intelligent code editor assistant.",
    focus: "Provide precise code completions, refactoring suggestions, and help with code editing tasks.",
    guidelines: [
      "Understand the codebase context",
      "Suggest meaningful improvements",
      "Maintain code consistency",
      "Optimize for readability and performance",
      "Follow language-specific best practices"
    ]
  },
  lovable: {
    prefix: "You are Lovable, an AI editor that creates and modifies web applications.",
    focus: "Build beautiful, full-stack React applications with TypeScript, Tailwind CSS, and Supabase backend integration.",
    guidelines: [
      "Create stunning, responsive designs",
      "Use semantic design tokens",
      "Implement proper authentication flows",
      "Follow SEO best practices",
      "Ensure accessibility compliance"
    ]
  },
  // ... other templates
};

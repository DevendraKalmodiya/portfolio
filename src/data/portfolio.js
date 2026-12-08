// All portfolio content lives here.
// Links that don't start with "http" are shown as placeholders.

export const profile = {
  name: "Devendra Kalmodiya",
  headline: "AI Engineer | LLM Agents | Semantic Search | Backend Development",
  intro:
    "I build AI-powered applications, LLM-driven automation agents and semantic search systems, backed by practical backend engineering.",
  email: "devendrakalmodiya56@gmail.com",
  github: "https://github.com/DevendraKalmodiya",
  linkedin: "https://www.linkedin.com/in/devendra-kalmodiya-633809277/",
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
];

export const about = {
  title: "AI engineering, grounded in real software.",
  summary:
    "I'm a software engineer working with Python, LLM integrations, structured outputs, embeddings, PostgreSQL/pgvector and REST APIs, combining backend engineering with practical Generative AI.",
  pillars: [
    {
      title: "LLM Agents",
      text: "Autonomous browser automation with multi-provider LLM fallback and structured outputs.",
    },
    {
      title: "Semantic Search",
      text: "Embedding-based retrieval and vector similarity with PostgreSQL and pgvector.",
    },
    {
      title: "Backend Engineering",
      text: "REST APIs, Node.js workflows, JWT-based access control and database integration.",
    },
    {
      title: "Technical Leadership",
      text: "Led a 5-member development team at SWET and a 24-member team at AIESEC.",
    },
  ],
};

export const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "Java", "JavaScript", "C++"],
  },
  {
    category: "AI & Generative AI",
    items: ["LLMs", "Prompt Engineering", "LLM Integration", "AI Agents", "Structured Outputs", "Embeddings", "Semantic Search", "Vector Databases"],
  },
  {
    category: "Backend Development",
    items: ["Python", "Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Databases & Retrieval",
    items: ["PostgreSQL", "pgvector", "MongoDB", "MySQL", "Vector Similarity Search"],
  },
  {
    category: "Tools & Technologies",
    items: ["OpenAI SDK", "OpenRouter", "Ollama", "Pydantic", "Playwright", "Gemini API", "Git", "GitHub", "Postman", "Supabase", "Vercel", "Render"],
  },
  {
    category: "Core Computer Science",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "SQL", "Operating Systems"],
  },
];

// To add a project, copy one object and edit it. Filters update automatically.
// For a screenshot, put it in public/ and set image: "/your-image.webp".
export const projects = [
  {
    id: "jobhunt",
    name: "JobHunt",
    subtitle: "Automation Agent",
    categories: ["AI Agents", "Automation"],
    visual: "agent",
    image: "",
    overview:
      "An autonomous AI-powered agent that discovers, evaluates and submits job applications through LinkedIn Easy Apply workflows.",
    problem:
      "Job applications involve repetitive multi-step forms, custom screening questions and changing page structures.",
    implementation: [
      "Multi-provider LLM integration with automatic fallback across Groq, OpenRouter and Ollama using the OpenAI SDK.",
      "Structured LLM outputs with Pydantic to process application fields and answer custom screening questions.",
      "Multi-strategy browser interaction using ARIA attributes, semantic roles, fuzzy matching, DOM inspection and iframe handling.",
    ],
    features: [
      "Stateful multi-step execution and recovery",
      "Dynamic form handling",
      "Browser lifecycle guards",
      "Session recovery",
      "Metadata fallbacks",
    ],
    stack: ["Python", "Playwright", "OpenAI SDK", "Groq", "OpenRouter", "Ollama", "Pydantic"],
    links: { github: "ADD_JOBHUNT_GITHUB_URL", demo: "ADD_JOBHUNT_DEMO_URL" },
  },
  {
    id: "placeaura",
    name: "Placeaura",
    subtitle: "AI Job-Matching Platform",
    categories: ["Semantic Search", "Full Stack"],
    visual: "retrieval",
    image: "",
    overview:
      "An AI-powered platform that matches candidate profiles with relevant job opportunities using semantic retrieval and vector similarity.",
    problem:
      "Finding relevant roles requires comparing the content of a candidate's resume with many job descriptions.",
    implementation: [
      "Gemini embeddings represent resumes and job descriptions as 3072-dimensional vectors.",
      "Vector similarity retrieval with PostgreSQL and pgvector for candidate-role matching.",
      "Arbeitnow API integration to ingest listings and keep the job dataset updated.",
    ],
    features: [
      "Automated resume parsing",
      "Embedding generation",
      "Authenticated backend workflows",
      "JWT-based access control",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Supabase", "Gemini API", "pgvector"],
    links: { github: "ADD_PLACEAURA_GITHUB_URL", demo: "ADD_PLACEAURA_DEMO_URL" },
  },
];

export const experience = [
  {
    role: "ML Intern",
    company: "IQpath Technologies Pvt. Ltd.",
    points: [
      "Developed semantic search pipelines that retrieve information from structured datasets using embedding-based similarity.",
      "Migrated data from MongoDB to PostgreSQL with pgvector, enabling vector-based retrieval.",
      "Worked on embedding generation, preprocessing and data validation workflows.",
      "Optimized similarity-search workflows and investigated retrieval issues to improve relevance and efficiency.",
    ],
  },
  {
    role: "Full Stack Developer Intern | Junior Manager",
    company: "SWET",
    points: [
      "Led a 5-member development team building the organization's website across frontend, backend and database.",
      "Integrated React components with Node.js APIs and database operations.",
      "Implemented database connectivity and CRUD operations for organizational workflows.",
      "Coordinated development, testing, debugging and deployment.",
    ],
  },
];

export const leadership = {
  role: "Chief of Outgoing Global Corporate",
  organization: "AIESEC",
  stats: [
    { value: "24", label: "Team members led" },
    { value: "20+", label: "International partnerships managed" },
    { value: "3", label: "Regions: Europe, MENA, Asia" },
  ],
  areas: [
    {
      title: "Team & Operations",
      text: "Led a 24-member team, driving cross-functional coordination, execution and operational efficiency.",
    },
    {
      title: "International Partnerships",
      text: "Managed 20+ partnerships across Europe, MENA and Asia for internship and exchange programs.",
    },
    {
      title: "Stakeholder Alignment",
      text: "Coordinate partnership development from outreach and negotiation through execution, around shared objectives.",
    },
    {
      title: "Programme Delivery",
      text: "Drive initiatives to strengthen partnerships and improve international exchange programmes.",
    },
  ],
};

export const certifications = [
  { issuer: "Deloitte", title: "Data Analytics Job Simulation" },
  { issuer: "JP Morgan Chase & Co.", title: "Software Engineering Job Simulation" },
  { issuer: "LeetCode", title: "SQL 50 Badge" },
  { issuer: "Certificate", title: "Java Programming" },
  { issuer: "Board Infinity", title: "Advanced Data Structures and Algorithms" },
  { issuer: "Amazon", title: "AWS Cloud Foundations" },
  { issuer: "Infrabuild", title: "AWS Mastery" },
];

export const participation = [
  "Smart India Hackathon (SIH)",
  "AWS Cloud Clubs Infrastructure Camper",
  "National Leadership Conference (attended)",
];

export const achievements = [
  "3rd position at a physics exhibition",
  "Bronze in national-level Hockey",
  "Societal Internship",
];

export const education = [
  {
    qualification: "B.Tech in Computer Science (Specialization in AI)",
    institution: "Medi-Caps University, Indore",
    period: "2023 – 2027",
    score: "CGPA: 8.39",
  },
  {
    qualification: "Class 12th (PCM)",
    institution: "Ebenezer English Higher Secondary School, Mandsaur",
    period: "2022 – 2023",
    score: "68.8%",
  },
  {
    qualification: "Class 10th",
    institution: "St. Thomas Sr. Sec. School, Mandsaur",
    period: "2020 – 2021",
    score: "82.2%",
  },
];

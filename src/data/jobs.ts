export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string; // single emoji/initial used as a simple avatar
  category: string;
  location: string;
  type: JobType;
  remote: boolean;
  salary: string;
  postedAgo: string;
  tags: string[];
  summary: string;
  description: string[];
  responsibilities: string[];
  requirements: string[];
}

export const CATEGORIES = [
  "Management Consulting",
  "Corporate Strategy",
  "Data & Analytics",
  "Operations",
  "Technology Consulting",
  "Financial Advisory",
] as const;

export const LOCATIONS = [
  "Remote",
  "New York, NY",
  "San Francisco, CA",
  "Chicago, IL",
  "Boston, MA",
  "London, UK",
  "Toronto, ON",
  "Singapore",
] as const;

export const TAGS = [
  "Strategy",
  "M&A",
  "Digital Transformation",
  "Machine Learning",
  "Healthcare",
  "Private Equity",
  "Supply Chain",
  "Sustainability",
  "Product",
  "Change Management",
] as const;

export const JOBS: Job[] = [
  {
    id: "abyssal-strategy-manager",
    title: "Strategy Manager — Ocean Economy Practice",
    company: "Abyssal Partners",
    companyLogo: "AP",
    category: "Management Consulting",
    location: "New York, NY",
    type: "Full-time",
    remote: false,
    salary: "$160k – $200k",
    postedAgo: "2h ago",
    tags: ["Strategy", "Sustainability", "Change Management"],
    summary:
      "Lead cross-functional engagements helping Fortune 500 clients navigate the blue economy and decarbonization.",
    description: [
      "Abyssal Partners is a boutique strategy firm advising global leaders on sustainable growth.",
      "As a Strategy Manager you will own client relationships and guide teams of analysts to deliver board-level recommendations.",
    ],
    responsibilities: [
      "Scope and structure complex strategic problems into actionable workstreams.",
      "Manage a team of 3–5 consultants and own day-to-day client communication.",
      "Synthesize analysis into compelling executive narratives.",
    ],
    requirements: [
      "5+ years in management consulting or corporate strategy.",
      "MBA or equivalent experience.",
      "Strong quantitative and storytelling skills.",
    ],
  },
  {
    id: "marianas-data-scientist",
    title: "Senior Data Scientist — Analytics Consulting",
    company: "Marianas Analytics",
    companyLogo: "MA",
    category: "Data & Analytics",
    location: "Remote",
    type: "Full-time",
    remote: true,
    salary: "$150k – $185k",
    postedAgo: "5h ago",
    tags: ["Machine Learning", "Product", "Healthcare"],
    summary:
      "Build predictive models and data products for healthcare and life-sciences clients across engagements.",
    description: [
      "Marianas Analytics helps organizations turn deep data into decisive action.",
      "You will partner directly with clients to design, build, and ship ML-driven insights.",
    ],
    responsibilities: [
      "Design and validate machine learning models end to end.",
      "Translate ambiguous business questions into analytical approaches.",
      "Mentor junior data scientists and review code.",
    ],
    requirements: [
      "4+ years applied data science experience.",
      "Fluency in Python and modern ML tooling.",
      "Experience presenting to non-technical stakeholders.",
    ],
  },
  {
    id: "trench-ops-consultant",
    title: "Operations Consultant — Supply Chain",
    company: "Trench Advisory",
    companyLogo: "TA",
    category: "Operations",
    location: "Chicago, IL",
    type: "Full-time",
    remote: false,
    salary: "$120k – $150k",
    postedAgo: "1d ago",
    tags: ["Supply Chain", "Digital Transformation"],
    summary:
      "Optimize manufacturing and logistics networks for industrial clients undergoing transformation.",
    description: [
      "Trench Advisory specializes in operational excellence for industrial and consumer goods companies.",
      "You will run diagnostics, identify savings, and implement lasting operational change.",
    ],
    responsibilities: [
      "Conduct operational diagnostics across plants and distribution centers.",
      "Build cost and capacity models to quantify opportunities.",
      "Support implementation alongside client teams on the ground.",
    ],
    requirements: [
      "3+ years in operations or supply chain consulting.",
      "Comfort with site visits and frequent travel.",
      "Lean / Six Sigma certification a plus.",
    ],
  },
  {
    id: "reef-strategy-analyst",
    title: "Corporate Strategy Analyst",
    company: "Coral Reef Capital",
    companyLogo: "CR",
    category: "Corporate Strategy",
    location: "Boston, MA",
    type: "Full-time",
    remote: false,
    salary: "$95k – $120k",
    postedAgo: "1d ago",
    tags: ["Strategy", "M&A", "Private Equity"],
    summary:
      "Support corporate development and strategic planning for a fast-growing investment platform.",
    description: [
      "Coral Reef Capital invests in and builds enduring businesses across sectors.",
      "As an Analyst you will sit at the intersection of strategy, finance, and execution.",
    ],
    responsibilities: [
      "Build financial and market models to evaluate new opportunities.",
      "Prepare materials for the investment committee and board.",
      "Track KPIs across portfolio companies.",
    ],
    requirements: [
      "1–3 years in banking, consulting, or corporate strategy.",
      "Excellent Excel and PowerPoint skills.",
      "Strong attention to detail.",
    ],
  },
  {
    id: "current-tech-consultant",
    title: "Technology Consultant — Cloud & Platforms",
    company: "Current Digital",
    companyLogo: "CD",
    category: "Technology Consulting",
    location: "San Francisco, CA",
    type: "Full-time",
    remote: true,
    salary: "$130k – $170k",
    postedAgo: "2d ago",
    tags: ["Digital Transformation", "Product"],
    summary:
      "Guide enterprise clients through cloud migration and platform modernization programs.",
    description: [
      "Current Digital helps enterprises modernize their technology backbone.",
      "You will bridge business strategy and engineering to deliver measurable outcomes.",
    ],
    responsibilities: [
      "Define cloud and platform architecture roadmaps with clients.",
      "Lead workshops to align business and technical stakeholders.",
      "Oversee delivery partners and track program milestones.",
    ],
    requirements: [
      "4+ years in technology consulting or solutions architecture.",
      "Hands-on experience with at least one major cloud provider.",
      "Strong communication and facilitation skills.",
    ],
  },
  {
    id: "tide-financial-advisor",
    title: "Financial Advisory Senior Associate — M&A",
    company: "High Tide Advisors",
    companyLogo: "HT",
    category: "Financial Advisory",
    location: "London, UK",
    type: "Full-time",
    remote: false,
    salary: "£70k – £95k",
    postedAgo: "3d ago",
    tags: ["M&A", "Private Equity", "Strategy"],
    summary:
      "Advise corporate and private equity clients on transactions from diligence to close.",
    description: [
      "High Tide Advisors is a cross-border M&A and transaction services firm.",
      "You will play a central role across the deal lifecycle.",
    ],
    responsibilities: [
      "Lead financial due diligence workstreams.",
      "Build valuation and synergy models.",
      "Draft transaction documents and client reports.",
    ],
    requirements: [
      "3+ years in transaction services, IB, or PE.",
      "ACA / CFA progress preferred.",
      "Strong analytical and project management skills.",
    ],
  },
  {
    id: "lagoon-change-lead",
    title: "Change Management Lead — Digital Transformation",
    company: "Blue Lagoon Group",
    companyLogo: "BL",
    category: "Management Consulting",
    location: "Toronto, ON",
    type: "Contract",
    remote: true,
    salary: "$110k – $140k",
    postedAgo: "4d ago",
    tags: ["Change Management", "Digital Transformation", "Product"],
    summary:
      "Drive organizational adoption of new operating models and digital tools at scale.",
    description: [
      "Blue Lagoon Group partners with organizations through large-scale change.",
      "You will design and run change programs that make transformation stick.",
    ],
    responsibilities: [
      "Develop change strategies, comms plans, and training.",
      "Engage stakeholders across all levels of the organization.",
      "Measure adoption and iterate on the approach.",
    ],
    requirements: [
      "5+ years in change management or org design.",
      "Experience with large transformation programs.",
      "Certification (Prosci/ADKAR) a plus.",
    ],
  },
  {
    id: "kelp-sustainability-consultant",
    title: "Sustainability Consultant — Climate Strategy",
    company: "Kelp Forest Co.",
    companyLogo: "KF",
    category: "Management Consulting",
    location: "Singapore",
    type: "Full-time",
    remote: false,
    salary: "S$120k – S$150k",
    postedAgo: "5d ago",
    tags: ["Sustainability", "Strategy"],
    summary:
      "Help APAC clients set and execute credible net-zero and ESG strategies.",
    description: [
      "Kelp Forest Co. advises organizations on the transition to a sustainable economy.",
      "You will shape climate strategy and decarbonization roadmaps for regional leaders.",
    ],
    responsibilities: [
      "Develop emissions baselines and reduction roadmaps.",
      "Advise on ESG reporting and disclosure frameworks.",
      "Build the business case for sustainability initiatives.",
    ],
    requirements: [
      "3+ years in sustainability or strategy consulting.",
      "Knowledge of major ESG frameworks.",
      "Passion for climate and the ocean economy.",
    ],
  },
];

export function getJobById(id: string): Job | undefined {
  return JOBS.find((job) => job.id === id);
}

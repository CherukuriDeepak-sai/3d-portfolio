export const site = {
  name: "Deepak Sai Cherukuri",
  short: "Deepak Sai",
  email: "deepaksaicherukuri@gmail.com",
  github: "https://github.com/deepaksaicherukuri",
  linkedin: "https://linkedin.com/in/deepaksaicherukuri",
};

export const roles = ["Python developer", "AI & ML builder", "AWS cloud architect", "internal tools maker"];

export type Visual = "recipe" | "classifier" | "aws";

export type Project = {
  id: string;
  title: string;
  summary: string;
  when: string;
  tags: string[];
  bullets: string[];
  visual: Visual;
};

export const projects: Project[] = [
  {
    id: "recipe-genie",
    title: "Recipe Genie",
    summary:
      "An AI recipe app that turns photos and videos of food into recipes, with chat and voice help, allergy filtering and a step-by-step cooking mode.",
    when: "2026 – present",
    tags: ["Team of 4", "Agile", "Git", "Trello"],
    bullets: [
      "Building an AI-powered recipe app that turns photos and videos into recipes, with chat and voice assistance, allergy filtering and a step-by-step cooking mode.",
      "Applied software engineering practices throughout: requirements gathering, modular design, version control with Git, code reviews and testing.",
      "Managed delivery with Agile sprints on Trello, breaking features into tasks, assigning owners, tracking progress and resolving blockers ahead of the December submission.",
    ],
    visual: "recipe",
  },
  {
    id: "image-classification",
    title: "Deep learning image classification",
    summary:
      "Three models compared on an 8-class image dataset. ResNet50 reached 99.81% test accuracy, DenseNet121 99.14% and a custom CNN 83.80%.",
    when: "Coursework",
    tags: ["Python", "TensorFlow", "ResNet50", "DenseNet121"],
    bullets: [
      "Built and compared three models for 8-class image classification with data augmentation: 83.80% (custom CNN), 99.81% (ResNet50) and 99.14% (DenseNet121) test accuracy.",
      "Analysed results with confusion matrices and ROC curves, investigated misclassifications, and identified broader datasets and external testing as next steps to validate generalisation.",
    ],
    visual: "classifier",
  },
  {
    id: "aws-warehouse",
    title: "AWS warehouse automation",
    summary:
      "A cloud architecture for warehouse inventory: real-time stock updates, access controls and low-stock alerts, mapped across seven AWS services.",
    when: "Coursework",
    tags: ["VPC", "EC2", "Lambda", "RDS", "S3", "CloudWatch", "IAM"],
    bullets: [
      "Designed a cloud architecture for warehouse inventory management, mapping requirements such as real-time inventory updates, access controls and low-stock alerts to seven AWS services.",
      "Documented the design and configuration, and resolved IAM permission issues, weighing scalability, availability, security and cost.",
    ],
    visual: "aws",
  },
];

export type Stop = {
  kind: "education" | "work";
  org: string;
  role: string;
  when: string;
  text: string;
  color: string;
};

export const journey: Stop[] = [
  {
    kind: "education",
    org: "Sri Venkateswara University",
    role: "Bachelor of Computer Applications",
    when: "2021 – 2024",
    text: "Studied computer applications in Tirupati, India, and wrote my first real programs.",
    color: "#f5b942",
  },
  {
    kind: "work",
    org: "Maang Technologies",
    role: "Python Developer Intern",
    when: "Dec 2024 – Oct 2025",
    text: "Built and maintained Django and Flask features from project requirements, debugged and tested code, and flagged blockers early to keep delivery on schedule.",
    color: "#3ecf8e",
  },
  {
    kind: "education",
    org: "University of East London",
    role: "MSc Computer Science with Industrial Placement",
    when: "2026 – 2028, expected",
    text: "Studying in London, with an industrial placement year built into the course.",
    color: "#2f7bf5",
  },
  {
    kind: "work",
    org: "Sainsbury's",
    role: "Customer Assistant",
    when: "May 2026 – present",
    text: "Lead daily trading huddles, help keep shelf availability above 98.5%, and hold 100% HACCP and Health & Safety compliance with top audit marks.",
    color: "#f26b1d",
  },
  {
    kind: "work",
    org: "University of East London",
    role: "Course Representative",
    when: "Oct 2026 – present",
    text: "Gather student feedback, turn it into clear, actionable issues for academic staff, and follow up until they're resolved.",
    color: "#a78bfa",
  },
];

// Small photo cards under the journey. To use a real photo, put a file named after `photo`
// (any of .jpg, .jpeg, .png, .webp) in src/assets/journey/; until then a styled card shows instead.
export type Snapshot = { photo: string; place: string; year: string; caption: string; color: string };

export const gallery: Snapshot[] = [
  { photo: "tirupati", place: "Tirupati, India", year: "2021", caption: "Starting my BCA at Sri Venkateswara University", color: "#f5b942" },
  { photo: "first-code", place: "Tirupati, India", year: "2022", caption: "Writing my first real programs", color: "#e8a33a" },
  { photo: "maang", place: "Maang Technologies", year: "2024", caption: "Python developer internship", color: "#3ecf8e" },
  { photo: "london", place: "London, UK", year: "2026", caption: "Moving to London for my MSc", color: "#2f7bf5" },
  { photo: "uel", place: "University of East London", year: "2026", caption: "MSc Computer Science", color: "#5b8ff9" },
  { photo: "sainsburys", place: "Sainsbury's", year: "2026", caption: "Running the morning huddle", color: "#f26b1d" },
  { photo: "course-rep", place: "University of East London", year: "2026", caption: "Course representative", color: "#a78bfa" },
  { photo: "recipe-genie", place: "London, UK", year: "2026", caption: "Building Recipe Genie with my team", color: "#e11d48" },
];

export type Cert = { issuer: string; title: string; glyph: string; bg: string; ink?: string };

export const certs: Cert[] = [
  { issuer: "MathWorks", title: "MATLAB", glyph: ">>", bg: "#0076a8" },
  { issuer: "MathWorks", title: "Deep Learning", glyph: "nn", bg: "#e16737" },
  { issuer: "MathWorks", title: "Computer Vision and Object Detection", glyph: "[ ]", bg: "#6d3fd9" },
  { issuer: "AWS Academy", title: "Graduate – Cloud Foundations", glyph: "aws", bg: "#232f3e", ink: "#ff9900" },
  { issuer: "Google", title: "Gemini for Application Developers", glyph: "G", bg: "#1a73e8" },
  { issuer: "Anthropic", title: "Claude 101", glyph: "C", bg: "#c96442" },
  { issuer: "Python bootcamp", title: "100 Days of Code: The Complete Python Pro Bootcamp", glyph: "100", bg: "#0f766e" },
];

export const toolkit: { name: string; items: string[] }[] = [
  { name: "Languages and frameworks", items: ["Python", "Django", "Flask", "SQL", "Java", "TensorFlow", "MATLAB"] },
  {
    name: "AWS",
    items: ["EC2", "S3", "Lambda", "RDS", "DynamoDB", "ECS", "IoT Core", "VPC", "IAM", "CloudWatch"],
  },
  { name: "Machine learning", items: ["CNNs", "Transfer learning", "Computer vision", "Model evaluation"] },
  { name: "Engineering practice", items: ["Git", "Linux", "Automation", "Debugging", "Testing", "Agile", "AI tools"] },
  {
    name: "Operations and leadership",
    items: [
      "Team leadership",
      "Stakeholder communication",
      "Prioritisation",
      "Feedback collection and analysis",
      "Representation and advocacy",
      "Conflict resolution",
      "Organisation and time management",
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What kind of role are you looking for?",
    a: "Non-research roles in AI governance, especially building internal tools and automations that help teams work more effectively.",
  },
  {
    q: "Are you looking for a placement?",
    a: "Yes. My MSc includes an industrial placement, so I'm open to placement roles. Email me and we can talk details.",
  },
  {
    q: "Have you worked on real products?",
    a: "Ten months as a Python developer intern at Maang Technologies, building and testing Django and Flask features against project requirements.",
  },
  {
    q: "How do you work in a team?",
    a: "On Recipe Genie, four of us run Agile sprints on Trello with Git and code reviews. At Sainsbury's I lead the daily trading huddle.",
  },
];

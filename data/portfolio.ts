export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  url: string;
  tld: string;
  category: string;
  note: string;
}

export const SITE_CONFIG = {
  name: "Sanjay Singh",
  initials: "SS",
  title: "Senior PHP Developer | Laravel | WordPress",
  shortIntro:
    "7+ years crafting scalable web applications, WooCommerce & e-commerce platforms, custom WordPress plugins, and RESTful APIs with global payment gateway integrations.",
  summary:
    "Senior PHP Developer with 7+ years of experience in developing and maintaining scalable web applications, e-commerce platforms, and RESTful APIs. Skilled in PHP, Laravel, WordPress, WooCommerce, MySQL, JavaScript, and third-party integrations. Proven track record of delivering 50+ client projects, integrating multiple payment gateways, developing custom WordPress plugins, and optimizing application performance.",
  location: "Lucknow, Uttar Pradesh",
  phone: "+91 8423884464",
  phoneHref: "tel:+918423884464",
  email: "singh.sanjay920@gmail.com",
  linkedin: "https://www.linkedin.com/in/sanjay-singh-23b9a3284",
  github: "https://github.com/sanjaysingh-fullstack-dev",
  photoPath: "/sanjay-singh.jpeg",
  resumePath: "/sanjay-singh-resume.pdf",
  availability: "Available for Senior Roles & Freelance",
};

export const MARQUEE_STACK = [
  "PHP 8",
  "Laravel",
  "WordPress",
  "WooCommerce",
  "CodeIgniter",
  "Node.js",
  "MySQL",
  "MongoDB",
  "REST APIs",
  "Stripe",
  "PayPal",
  "Shopify",
  "JavaScript",
  "Bootstrap",
  "Linux CLI",
  "Git & GitHub",
];

export const HIGHLIGHT_STATS = [
  { value: "7+", label: "Years Experience" },
  { value: "50+", label: "Client Projects" },
  { value: "30+", label: "Web Apps Built" },
  { value: "5", label: "Payment Gateways" },
];

export const ACHIEVEMENTS = [
  "7+ Years of Professional Experience",
  "Delivered 50+ International Client Projects",
  "Developed 30+ Websites & Web Applications",
  "PHP & Laravel Backend Architecture Specialist",
  "WordPress & WooCommerce Plugin Development",
  "REST & Third-Party API Integration Expert",
  "Stripe, PayPal, WePay, 2Checkout & Omise",
  "Database Optimization & Performance Tuning",
];

export const SKILL_GROUPS: SkillGroup[] = [
  { category: "Languages & Core", items: ["PHP", "JavaScript", "HTML5", "CSS3", "AJAX", "jQuery"] },
  { category: "Frameworks & CMS", items: ["Laravel", "CodeIgniter", "Node.js", "WordPress", "WooCommerce", "Shopify"] },
  { category: "Databases & APIs", items: ["MySQL", "MongoDB", "REST APIs", "Google API", "Facebook API", "Amazon API", "Mailchimp", "Trello"] },
  { category: "Payments & DevOps", items: ["Stripe", "PayPal", "WePay", "2Checkout", "Omise", "Git", "GitHub", "Composer", "Postman", "cPanel", "Apache", "Ubuntu"] },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Just My IQ",
    role: "Senior PHP Developer",
    period: "July 2025 – June 2026",
    location: "Remote · Noida, UP",
    responsibilities: [
      "Developed and maintained web applications using Laravel and WordPress.",
      "Customized WordPress themes and plugins according to client requirements.",
      "Built and maintained WooCommerce-based e-commerce solutions.",
      "Integrated third-party APIs, payment gateways, and tuned app performance.",
    ],
  },
  {
    company: "Bronze Byte IT Solutions",
    role: "Senior Software Engineer",
    period: "May 2024 – March 2025",
    location: "Mohali, Punjab",
    responsibilities: [
      "Developed web applications using Laravel, WordPress, and Node.js.",
      "Designed and developed RESTful APIs using Node.js for web and third-party apps.",
      "Customized WordPress themes, plugins, and WooCommerce solutions.",
      "Managed international client communication and technical delivery.",
    ],
  },
  {
    company: "Kodion Software Pvt. Ltd.",
    role: "Senior PHP Developer",
    period: "May 2022 – Feb 2024",
    location: "Mohali, Punjab",
    responsibilities: [
      "Developed scalable Laravel applications and REST APIs.",
      "Integrated Stripe and PayPal payment gateways.",
      "Built custom WordPress plugins and resolved production issues.",
    ],
  },
  {
    company: "Web Utopian Pvt. Ltd.",
    role: "Senior Web Developer",
    period: "July 2021 – March 2022",
    location: "Mohali, Punjab",
    responsibilities: [
      "Built and maintained WordPress and WooCommerce websites.",
      "Implemented new features and collaborated with QA for deployment.",
    ],
  },
  {
    company: "Nucleo System Pvt. Ltd.",
    role: "Senior Software Engineer",
    period: "Dec 2019 – June 2021",
    location: "Mohali, Punjab",
    responsibilities: [
      "Developed web applications using CodeIgniter, PHP, and WordPress.",
      "Integrated Omise and 2Checkout payment gateways and REST APIs.",
    ],
  },
  {
    company: "Bytecode Technology Pvt. Ltd.",
    role: "PHP Developer",
    period: "June 2017 – March 2019",
    location: "Mohali, Punjab",
    responsibilities: [
      "Built dynamic websites using Core PHP, MySQL, WordPress, and WooCommerce.",
      "Integrated Stripe, PayPal, and WePay payment gateways.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  { id: "01", title: "Just My IQ", domain: "justmyiq.com", url: "https://justmyiq.com/", tld: ".com", category: "Laravel · WordPress", note: "Web platform associated with Sanjay Singh's Senior PHP Developer role." },
  { id: "02", title: "Curly Strings", domain: "curlystrings.ee", url: "https://www.curlystrings.ee/", tld: ".ee", category: "Client Platform", note: "Featured live client website delivered in portfolio." },
  { id: "03", title: "OCL T20", domain: "oclt20.com", url: "https://oclt20.com/", tld: ".com", category: "Sports Web", note: "Featured live client website delivered in portfolio." },
  { id: "04", title: "Gearbox", domain: "gearbox.ae", url: "https://gearbox.ae/", tld: ".ae", category: "UAE Client", note: "Featured live client website delivered in portfolio." },
  { id: "05", title: "Royalty Purchaser", domain: "royaltypurchaser.com", url: "https://royaltypurchaser.com/", tld: ".com", category: "Business Web", note: "Featured live client website delivered in portfolio." },
  { id: "06", title: "US Visa Book – Chances", domain: "usvisabook.me/chances", url: "https://usvisabook.me/chances/", tld: ".me", category: "Web App", note: "Featured live web project delivered in portfolio." },
  { id: "07", title: "Gov DS-160", domain: "govds160.com", url: "https://govds160.com/", tld: ".com", category: "Web Platform", note: "Featured live client website delivered in portfolio." },
  { id: "08", title: "Body Beyond Birth", domain: "bodybeyondbirth.com", url: "https://bodybeyondbirth.com/", tld: ".com", category: "Wellness", note: "Featured live client website delivered in portfolio." },
  { id: "09", title: "LTX Connect", domain: "ltxconnect.org", url: "https://ltxconnect.org/", tld: ".org", category: "Organization", note: "Featured live client website delivered in portfolio." },
  { id: "10", title: "Berlin Academy", domain: "berlin-academy.com", url: "https://www.berlin-academy.com/", tld: ".com", category: "Education", note: "Featured live client website delivered in portfolio." },
  { id: "11", title: "Winterpret (Kadonation)", domain: "winterpret.kadonation.com", url: "https://winterpret.kadonation.com/", tld: ".com", category: "Campaign", note: "Featured live web project delivered in portfolio." },
  { id: "12", title: "Dog Training Australia", domain: "dogtraining.com.au", url: "https://dogtraining.com.au/", tld: ".com.au", category: "AU Client", note: "Featured live client website delivered in portfolio." },
  { id: "13", title: "Hoochy Poochy", domain: "hoochypoochy.com.au", url: "https://hoochypoochy.com.au", tld: ".com.au", category: "AU Client", note: "Featured live client website delivered in portfolio." },
];

export const EDUCATION = {
  degree: "B.E. in Computer Science & Engineering",
  institution: "S.R.I.T.S., Datia (R.G.P.V., Bhopal)",
};

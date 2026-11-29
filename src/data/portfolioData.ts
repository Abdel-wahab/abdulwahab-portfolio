import portraitImg from '../assets/portrait/abdul-wahab.png';
import portraitBwImg from '../assets/portrait/abdul-wahab-bw.png';

import kamoHero from '../assets/projects/kamo/hero-mockup.jpg';
import kamoHome from '../assets/projects/kamo/home-screen.jpg';
import kamoMenu from '../assets/projects/kamo/menu-screen.jpg';

import eatWellHero from '../assets/projects/eat-well/hero-mockup.jpg';
import eatWellMockup1 from '../assets/projects/eat-well/mockup-1.jpg';
import eatWellMockup2 from '../assets/projects/eat-well/mockup-2.jpg';

import nileLensHero from '../assets/projects/nile-lens/hero-mockup.jpg';
import nileLensHome from '../assets/projects/nile-lens/home-screen.jpg';
import nileLensLogin from '../assets/projects/nile-lens/login-screen.jpg';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  format: 'desktop' | 'mobile' | 'mockup';
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  type: string;
  overview: string;
  highlights: string[];
  coverImage: string;
  coverAlt: string;
  screenshots: ProjectScreenshot[];
}

export interface ServiceItem {
  number: string;
  title: string;
  items: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    emphasis?: 'primary' | 'secondary';
    badge?: string;
  }[];
}

export const DESIGNER_INFO = {
  name: 'Abdul-wahab Ashour',
  title: 'Junior UI/UX Designer',
  fullTitle: 'Junior UI/UX Designer | IT Student',
  location: 'Hurghada, Egypt',
  email: 'mosahopa@gmail.com',
  phoneDisplay: '+201028723629',
  whatsappUrl: 'https://wa.me/201028723629',
  linkedinUrl: 'https://www.linkedin.com/in/abdulwahab-mohamed-6b9393357/',
  behanceUrl: 'https://www.behance.net/hobamohamed1',
  portrait: portraitImg,
  portraitBw: portraitBwImg,
  heroIntro:
    'Combining user-centered UI/UX design with an Information Technology background to craft intuitive, expressive, and functional digital experiences.',
};

export const NAV_SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'nile-lens',
    title: 'Nile Lens',
    type: 'Egypt Tourism & Exploration App',
    overview:
      "Nile Lens is a tourism exploration app designed to help users discover Egypt's destinations across all governorates. It provides an organized way to explore archaeological, cultural, religious, desert, and other tourism experiences. The app also introduces AI-powered features that help users understand ancient Egyptian heritage through interactive experiences, including hieroglyphic translation and 3D archaeological visualization.",
    highlights: [
      'Discover destinations across all Egyptian governorates',
      'Explore archaeological, cultural, religious, and desert tourism',
      'AI-powered hieroglyphic translation and 3D archaeological visualization',
    ],
    coverImage: nileLensHero,
    coverAlt: 'Nile Lens Egypt tourism exploration mobile app showcase',
    screenshots: [
      {
        src: nileLensHero,
        alt: 'Nile Lens dual phone presentation',
        caption: 'App Brand Identity & Destination Discovery',
        format: 'mockup',
      },
      {
        src: nileLensHome,
        alt: 'Nile Lens Giza destination exploration screen',
        caption: 'Governorate Exploration — Historical Wonders & Categories',
        format: 'mobile',
      },
      {
        src: nileLensLogin,
        alt: 'Nile Lens welcome and login interface',
        caption: 'Welcome & Authentication Flow',
        format: 'mobile',
      },
    ],
  },
  {
    number: '02',
    slug: 'kamo',
    title: 'Kamo',
    type: 'Restaurant Website',
    overview:
      'A modern and engaging restaurant website designed to provide customers with a seamless dining experience. The platform allows users to explore the menu, discover delicious pizza options, customize their orders, place online orders for delivery or pickup, and reserve a table for an enjoyable dine-in experience. The design focuses on creating an intuitive and visually appealing interface that makes ordering food and booking a table quick, simple, and enjoyable.',
    highlights: [
      'Explore the menu and discover wood-fired pizza options',
      'Customize orders and place online orders for delivery or pickup',
      'Reserve a table for a seamless dine-in experience',
    ],
    coverImage: kamoHero,
    coverAlt: 'Kamo Pizzeria website desktop presentation on laptop mockup',
    screenshots: [
      {
        src: kamoHero,
        alt: 'Kamo Pizzeria hero presentation',
        caption: 'Visual Identity & Desktop Presentation',
        format: 'mockup',
      },
      {
        src: kamoHome,
        alt: 'Kamo Pizzeria home page interface',
        caption: 'Home Page — Hero, Table Booking & Recommended Selection',
        format: 'desktop',
      },
      {
        src: kamoMenu,
        alt: 'Kamo Pizzeria menu and offers interface',
        caption: 'Menu Page — Offers, Pizza Categories & Ordering Flow',
        format: 'desktop',
      },
    ],
  },
  {
    number: '03',
    slug: 'eat-well',
    title: 'Eat Well',
    type: 'Organic & Healthy Food Shopping App',
    overview:
      'The Organic and Healthy Shopping App provides easy access to trusted, non-GMO and organic foods for people with specific dietary and health needs. By partnering with local farms and healthy kitchens, the app offers fresh produce, meats, dairy, and healthy meals with clear nutritional information and diet-based filters such as keto, vegan, and paleo, helping users make informed and healthier food choices effortlessly.',
    highlights: [
      'Trusted non-GMO and organic foods from local farms and healthy kitchens',
      'Clear nutritional information for informed food choices',
      'Diet-based filters including keto, vegan, and paleo',
    ],
    coverImage: eatWellHero,
    coverAlt: 'Eat Well organic food shopping mobile app presentation',
    screenshots: [
      {
        src: eatWellHero,
        alt: 'Eat Well mobile onboarding and account screen',
        caption: 'Onboarding & Account Creation Experience',
        format: 'mockup',
      },
      {
        src: eatWellMockup1,
        alt: 'Eat Well mobile app product discovery screens',
        caption: 'Dietary Categories & Product Discovery',
        format: 'mockup',
      },
      {
        src: eatWellMockup2,
        alt: 'Eat Well mobile app shopping and nutrition screens',
        caption: 'Shopping Experience & Nutritional Details',
        format: 'mockup',
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'UI/UX Design',
    items: [
      'User-Centered Interface Design',
      'Responsive Web & Mobile Design',
      'High-Fidelity UI Design',
    ],
  },
  {
    number: '02',
    title: 'User Research',
    items: [
      'User Interviews & Surveys',
      'Competitor Analysis',
      'User Personas & Journey Maps',
    ],
  },
  {
    number: '03',
    title: 'Web Design',
    items: [
      'Landing Pages & Websites',
      'Responsive Design',
      'Modern Visual Experiences',
    ],
  },
  {
    number: '04',
    title: 'Mobile Design',
    items: [
      'iOS & Android UI Design',
      'Intuitive User Experiences',
      'Interactive App Prototypes',
    ],
  },
  {
    number: '05',
    title: 'Redesign',
    items: [
      'UI Improvements',
      'UX Optimization',
      'Modern Visual Experience',
    ],
  },
];

export const ABOUT_CONTENT = {
  headline: 'Behind every great design is an even greater story.',
  paragraphs: [
    "I'm a Junior UI/UX Designer and IT student passionate about creating intuitive, engaging, and user-centered digital experiences. With a technical background in programming and networking, I combine design thinking with problem-solving to build digital interfaces that are both visually appealing and functional.",
    "I'm particularly interested in understanding users, identifying their needs, and transforming ideas into meaningful digital solutions.",
  ],
  pillars: [
    { label: 'Focus', value: 'User-Centered Thinking' },
    { label: 'Foundation', value: 'IT & Problem-Solving' },
    { label: 'Mindset', value: 'Continuous Learning' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    subtitle: 'Core Design Methodology',
    items: [
      { name: 'User Research' },
      { name: 'User Analysis' },
      { name: 'Pain Point Identification' },
      { name: 'Wireframing' },
      { name: 'Prototyping' },
      { name: 'User-Centered Design' },
      { name: 'Usability Principles' },
    ],
  },
  {
    id: 'tools',
    title: 'Design Tools',
    subtitle: 'Primary & Supporting Software',
    items: [
      { name: 'Figma', emphasis: 'primary', badge: 'Primary Design Tool' },
      { name: 'Adobe Photoshop', emphasis: 'secondary' },
      { name: 'Adobe Illustrator', emphasis: 'secondary' },
    ],
  },
  {
    id: 'technical',
    title: 'Technical Skills',
    subtitle: 'Information Technology Foundation',
    items: [
      { name: 'C++' },
      { name: 'C#' },
      { name: 'Networking Fundamentals (CCNA)' },
      { name: 'Embedded Systems Basics' },
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'Collaboration & Execution',
    items: [
      { name: 'Problem Solving' },
      { name: 'Communication' },
      { name: 'Team Collaboration' },
      { name: 'Adaptability' },
      { name: 'Time Management' },
      { name: 'Receiving and Applying Feedback' },
    ],
  },
];

export const EXPERIENCE_DATA = {
  role: 'UI/UX Design Trainee',
  organization: 'Digital Egypt Pioneers Initiative (DEPI)',
  period: '2025–2026 | Completed',
  note: "DEPI is an initiative under Egypt's Ministry of Communications and Information Technology.",
  responsibilities: [
    'Conducted user research and user analysis to identify user needs and pain points.',
    'Created wireframes and interactive prototypes using Figma.',
    'Designed web and mobile interfaces following user-centered design principles.',
    'Applied usability principles to improve the user experience.',
    'Participated in design reviews and incorporated feedback into design improvements.',
    'Collaborated with team members to develop and present design solutions.',
  ],
};

export const EDUCATION_DATA = {
  institution: 'Egyptian German College of Technology in Assiut',
  faculty: 'Faculty of Industry and Energy Technology',
  degree: "Bachelor's Degree in Information Technology (IT)",
  period: '2023–2027 | Expected Graduation',
};

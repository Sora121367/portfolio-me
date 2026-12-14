// Single source of truth for all site copy.
// PRIVACY RULE: never add date of birth, sex, marital status, health, place of birth,
// street address, or referees' names/phones/emails. Only the fields below are approved.
// Lines marked FLAVOR are narrative copy not taken verbatim from the CV: confirm with the owner.

export type Accent = 'blue' | 'green' | 'yellow' | 'coral' | 'purple';
export type IconName = 'book' | 'cap' | 'code' | 'spark' | 'send' | 'mail' | 'phone' | 'pin' | 'linkedin';
export type ArrowVariant = 'drop-left' | 'loop-left' | 'wave-down' | 'swoop-left' | 'pointer-up' | 'dash-right';
export type CodeTone = 'plain' | 'keyword' | 'string' | 'number' | 'comment';
export interface CodeToken { text: string; tone?: CodeTone }

interface VisualBase { caption: string; tilt: number }
export type Visual =
  | (VisualBase & { kind: 'photo'; src: string; alt: string; width: number; height: number; pointerNote?: string })
  | (VisualBase & { kind: 'code'; filename: string; lines: CodeToken[][] })
  | (VisualBase & { kind: 'notebook'; lines: string[] })
  | (VisualBase & { kind: 'app'; app: 'marketplace' | 'tutor'; label: string });

export interface Project { name: string; tagline: string; context: string; role: string; tech: string[]; bullets: string[] }
export interface Lead { note: string; arrow: ArrowVariant; noteSide: 'left' | 'right'; flipArrow?: boolean; badge?: IconName }
export interface Chapter {
  id: string; accent: Accent; title: string; period: string; meta?: string;
  lead?: Lead; paragraphs: string[]; notes?: string[]; project?: Project; visual: Visual; stickies?: string[];
}
export interface SkillGroup { label: string; accent: Accent; items: string[] }
export interface ContactItem { icon: IconName; lead: string; label: string; href?: string; accent?: Accent; external?: boolean }
export interface Language { name: string; code: string; level: string }

// Update width/height with the real values printed by the sharp step.
export const PROFILE_PHOTO = { src: '/images/profile.jpg', alt: 'Portrait of Un Sovannara', width: 640, height: 825 };

export const profile = {
  name: 'Un Sovannara',
  shortName: 'Sovannara',
  role: 'Full-Stack & AI Developer',
  location: 'Phnom Penh, Cambodia',
  email: 'unsovannara12@gmail.com',
  phoneDisplay: '089 949 348',
  phoneE164: '+85589949348',
  linkedin: 'https://www.linkedin.com/in/un-sovannara/',
  description:
    'Portfolio of Un Sovannara, a full-stack and AI developer from Phnom Penh, Cambodia, trained at Korea Software HRD Center. Spring Boot, Next.js, PostgreSQL, local LLMs and RAG.',
};

export const hero = {
  greeting: 'Hi. I’m Sovannara.',
  tagline: 'A developer.',
  subtitle: 'Full-stack & AI developer, trained at Korea Software HRD Center · Phnom Penh, Cambodia',
};

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', accent: 'blue', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  { label: 'Frontend', accent: 'green', items: ['HTML', 'CSS', 'Tailwind CSS', 'Next.js'] },
  { label: 'Backend', accent: 'yellow', items: ['Spring Boot', 'Spring Security', 'JWT', 'MyBatis', 'JPA / Hibernate', 'OAuth2 / Keycloak', 'REST APIs', 'Microservices'] },
  { label: 'AI', accent: 'coral', items: ['Ollama', 'vLLM', 'Hugging Face', 'LangChain', 'LlamaIndex', 'RAG'] },
  { label: 'Data & DevOps', accent: 'purple', items: ['PostgreSQL', 'Data Modeling', 'Docker', 'Docker Compose', 'Linux', 'Git & GitHub'] },
];

export const journey = {
  heading: 'My developer journey',
  intro: {
    note: 'It all started in Phnom Penh, 2019', // FLAVOR
    aside: 'Here’s how I got here, one step at a time.', // FLAVOR
  },
};

export const languages: Language[] = [
  { name: 'Khmer', code: 'km', level: 'Native' },
  { name: 'English', code: 'en', level: 'Good (writing, listening and reading)' },
  { name: 'Korean', code: 'ko', level: 'Intermediate (reading and writing)' },
];

export const chapters: Chapter[] = [
  {
    id: 'high-school',
    accent: 'blue',
    title: 'High School',
    period: '2019 – 2022',
    meta: 'Prek Eng High School, Phnom Penh',
    paragraphs: [
      'I earned my high school certificate at Prek Eng High School in Phnom Penh.',
      'By the end of it I knew what I wanted to study next: information technology engineering.', // FLAVOR
    ],
    notes: ['High school certificate, 2022', 'Next stop: the Royal University of Phnom Penh'],
    visual: {
      kind: 'code',
      filename: 'ChapterOne.java',
      caption: 'Prek Eng – 2019',
      tilt: -6,
      lines: [
        [{ text: '// chapter one', tone: 'comment' }],
        [{ text: 'String', tone: 'keyword' }, { text: ' school = ' }, { text: '"Prek Eng High School"', tone: 'string' }, { text: ';' }],
        [{ text: 'int', tone: 'keyword' }, { text: '[] years = { ' }, { text: '2019', tone: 'number' }, { text: ', ' }, { text: '2022', tone: 'number' }, { text: ' };' }],
        [{ text: 'String', tone: 'keyword' }, { text: ' next = ' }, { text: '"IT Engineering"', tone: 'string' }, { text: ';' }],
      ],
    },
  },
  {
    id: 'university',
    accent: 'green',
    title: 'University',
    period: '2022 – 2026',
    meta: 'Royal University of Phnom Penh',
    lead: { note: 'Then I chose IT engineering at RUPP', arrow: 'loop-left', noteSide: 'left', badge: 'cap' },
    paragraphs: [
      'Four years of a Bachelor’s Degree in Information Technology Engineering at the Royal University of Phnom Penh.',
      'Alongside the degree I wanted hands-on experience building real software, which led me to Korea Software HRD Center.', // FLAVOR
    ],
    notes: ['Bachelor’s Degree in IT Engineering', 'Royal University of Phnom Penh (RUPP)'],
    visual: {
      kind: 'notebook',
      caption: 'RUPP – 2022',
      tilt: 5,
      lines: ['Royal University of Phnom Penh', 'Bachelor’s in IT Engineering', '2022 → 2026'],
    },
  },
  {
    id: 'hrd-basic',
    accent: 'yellow',
    title: 'Basic Course',
    period: 'Feb – Jul 2026',
    meta: 'Korea Software HRD Center · 810 hours',
    lead: { note: 'Then I joined Korea Software HRD Center', arrow: 'wave-down', noteSide: 'left', badge: 'code' },
    paragraphs: [
      'Five months of full-time training at Korea Software HRD Center: 810 hours, Monday to Friday, 7.5 hours a day.',
      'Java (J2SE, plus J2EE with Maven and MVC), the web from HTML, CSS and JavaScript to Tailwind CSS and Next.js, and Spring Boot with MyBatis, RESTful web services, Spring Security, JWT and Thymeleaf.',
      'Plus PostgreSQL and data modeling, Linux, Docker, GitHub, UI/UX, and AI coding tools like Cursor, Claude Code and Codex.',
    ],
    project: {
      name: 'Kasephal',
      tagline:
        'A B2B agriculture marketplace that connects Cambodian farmers with urban buyers through price negotiation, digital forward contracts, escrow payments and bilingual chat.',
      context: 'Basic Course project · Feb – Jul 2026',
      role: 'Full-Stack Developer (API Integration & Backend)',
      tech: ['Next.js', 'Spring Boot', 'PostgreSQL', 'RESTful APIs'],
      bullets: [
        'Integrated the team’s frontend UI with backend RESTful APIs for the platform’s core features: product listings, price negotiation, digital forward contracts, escrow payments and bilingual chat.',
        'Contributed to backend development with Spring Boot.',
      ],
    },
    visual: { kind: 'app', app: 'marketplace', label: 'Illustrative mock-up of the Kasephal marketplace interface', caption: 'Kasephal – 2026', tilt: -5 },
    stickies: ['Java', 'Spring Boot', 'Next.js', 'PostgreSQL'],
  },
  {
    id: 'hrd-advanced',
    accent: 'coral',
    title: 'Advanced Course',
    period: 'Jul – Dec 2026',
    meta: 'Korea Software HRD Center · 630 hours',
    lead: { note: 'Then I went deeper: local LLMs and microservices', arrow: 'swoop-left', noteSide: 'right', badge: 'spark' },
    paragraphs: [
      'Another 630 hours at Korea Software HRD Center, from July 27 to December 3, 2026.',
      'My core track was AI Engineering, “Mastering Local LLM”: deploying and optimizing models with Python, Ollama, vLLM and Hugging Face, and building RAG pipelines with LangChain and LlamaIndex.',
      'In the Spring Advanced track I learned to architect, secure and deploy distributed applications: Docker and Docker Compose, JPA/Hibernate, OAuth2/Keycloak, and microservice patterns like API gateways, service discovery and event-driven messaging.',
    ],
    notes: ['Core track: AI Engineering, Mastering Local LLM', 'Additional track: Spring Advanced'],
    project: {
      name: 'InsightHub',
      tagline:
        'An AI learning platform that turns lecture materials into summaries, quizzes, flashcards and a multilingual AI tutor that gives source-cited answers.',
      context: 'Advanced Course project · Jul – Dec 2026',
      role: 'AI Service & Backend Developer',
      tech: ['Python', 'Ollama', 'Spring Boot', 'PostgreSQL'],
      bullets: [
        'Built the AI service for the platform’s AI features: summary, quiz and flashcard generation from uploaded lecture materials.',
        'Developed the RAG pipeline that grounds the AI tutor’s answers in the course materials and cites their sources.',
        'Integrated the Spring Boot backend services with the AI service.',
      ],
    },
    visual: { kind: 'app', app: 'tutor', label: 'Illustrative mock-up of the InsightHub AI tutor interface', caption: 'InsightHub – 2026', tilt: 4 },
    stickies: ['RAG', 'Ollama', 'Keycloak', 'Microservices'],
  },
  {
    id: 'today',
    accent: 'purple',
    title: 'Today',
    period: 'Now',
    meta: 'Phnom Penh, Cambodia',
    lead: { note: 'I’m improving my Korean, one word at a time', arrow: 'wave-down', noteSide: 'right', flipArrow: true, badge: 'send' }, // FLAVOR
    paragraphs: [
      'With 1,440 hours of training at Korea Software HRD Center behind me, I’m open to Full-Stack Developer and AI Engineer roles.',
      'I enjoy working across the stack, from Spring Boot services and PostgreSQL to Next.js interfaces and local LLM features.', // FLAVOR
    ],
    notes: [
      'Khmer: native',
      'English: good (writing, listening and reading)',
      'Korean: intermediate (reading and writing)',
      'References available on request',
    ],
    visual: { kind: 'photo', ...PROFILE_PHOTO, caption: 'Phnom Penh – 2026', tilt: -4, pointerNote: 'That’s me!' },
  },
];

export const contact: ContactItem[] = [
  { icon: 'mail', lead: 'You can write to me at', label: profile.email, href: `mailto:${profile.email}`, accent: 'green' },
  { icon: 'phone', lead: 'Or give me a call on', label: profile.phoneDisplay, href: `tel:${profile.phoneE164}`, accent: 'purple' },
  { icon: 'linkedin', lead: 'Or connect with me on', label: 'LinkedIn', href: profile.linkedin, accent: 'blue', external: true },
  { icon: 'pin', lead: 'I’m based in', label: profile.location },
];

export interface NavLink { label: string; href: string; accent: Accent; matches?: string[] }
export const navLinks: NavLink[] = [
  { label: 'Home', href: '#top', accent: 'blue' },
  { label: 'Skills', href: '#skills', accent: 'green' },
  { label: 'Journey', href: '#journey', accent: 'yellow' },
  { label: 'Projects', href: '#kasephal', accent: 'coral', matches: ['kasephal', 'insighthub'] },
  { label: 'Contact', href: '#contact', accent: 'purple' },
];

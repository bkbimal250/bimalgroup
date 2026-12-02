import type { TeamMember } from '@/src/types';

/**
 * Centralized team & portfolio directory. Avoid exposing personal phone numbers or private addresses.
 */
export const teamData: TeamMember[] = [
{
  id: 'team-lead-engineering',
  name: 'Bimal Vishwakarma',
  role: 'Full-Stack Engineer & Architect',
  location: 'Sanpada, Navi Mumbai, India',
  photoPath: '/images/team/bimal-ceo-developer.png',
  photoAlt: 'Portrait of Bimal Vishwakarma, Principal Full-Stack Engineer',
  skills: [
    'Python',
    'JavaScript',
    'TypeScript',
    'C++',
    'React.js',
    'Next.js',
    'Redux',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'Django',
    'DRF',
    'FastAPI',
    'PostgreSQL',
    'MySQL',
    'SQL Server',
    'MongoDB',
    'Redis',
    'Docker',
    'Linux',
    'CI/CD',
    'GenAI',
    'LangChain',
    'RAG',
    'Selenium',
    'WhatsApp AI Automation',
    'OpenAI API',
    'android development',
    'kotlin',
    'Jetpack Compose',
    'system design',
  ],
  biography:
    'Full-stack software engineer building scalable, revenue-driven platforms across frontend interfaces, backend APIs, databases, and AI-powered automation. Experienced in shipping booking platforms, job portals, CRM systems, biometric HR tools, and document generators with real-time workflows and production deployments.',
  experience:
    'Jan 2024 – Present: Full Stack Web Developer at Disha Online Solution (Navi Mumbai); Aug 2024 – Nov 2024: Web Developer Intern at Sublime Technology (Navi Mumbai); B.Sc. Information Technology, University of Mumbai (9.45/10 GPA).',
  githubUrl: 'https://github.com/bkbimal250',
  linkedinUrl: 'https://www.linkedin.com/in/bkbimal',
  portfolioUrl: 'https://bimaldeveloper.netlify.app/',
  isPlaceholder: false,
},

  {
    id: 'team-product-design',
    name: 'Ramesh Vishwakarma (Placeholder)',
    role: 'Lead Product Designer & Frontend Engineer',
    location: 'Remote',
    photoAlt: 'Portrait placeholder for Lead Product Designer',
    skills: ['UI/UX Systems', 'Design Tokens', 'Figma', 'Tailwind CSS', 'Accessibility (WCAG 2.2)'],
    biography:
      'Placeholder biography: Replace with verified background covering B2B interface design, design systems, responsive frontends, and usability research.',
    experience: 'Replace with verified product design & frontend engineering background',
    githubUrl: 'https://github.com/bimalglobal',
    linkedinUrl: 'https://www.linkedin.com/in/ankit-kumar-276941295/',
    isPlaceholder: true,
  }


];

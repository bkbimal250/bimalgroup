import type { ProjectFilterOption, ProjectItem } from "@/src/types";

/**
 * Bimal Global portfolio projects.
 *
 * Editorial notes:
 * - These are real projects identified by the portfolio owner, not sample case studies.
 * - Confirm project years, exact responsibilities, technologies and production features
 *   against each project's codebase before publishing more specific claims.
 * - Add verified screenshots to /public/images/projects/ and update screenshots arrays.
 * - GitHub links are stored in sourceUrl; see the note below if ProjectItem has no sourceUrl.
 * - No invented testimonials, metrics, client contracts or private deployment URLs.
 */

export const projectFilterOptions: ProjectFilterOption[] = [
  { value: "all", label: "All Projects" },
  { value: "websites", label: "Websites" },
  { value: "full-stack", label: "Full-Stack Applications" },
  { value: "mobile", label: "Mobile Apps" },
  { value: "ui-ux", label: "UI/UX" },
];

/**
 * Existing ProjectItem fields are preserved for drop-in compatibility.
 * Add desktop to the ProjectItem category union and projectFilterOptions if you
 * want a dedicated Desktop Applications filter for PIXINIT.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "proj-mastercall",
    slug: "mastercall-call-tracking-lead-management",
    title: "MasterCall – Call Tracking & Lead Management Platform",
    category: "full-stack",
    categoryLabel: "Full-Stack Applications",
    year: "2026",
    clientType: "Business Communications & CRM",

    shortSummary:
      "A comprehensive multi-tenant call tracking and lead management platform with an integrated Android application, enabling businesses to monitor customer interactions, manage leads, automate follow-ups, and streamline communication workflows.",

    businessProblem:
      "Businesses handling high volumes of customer calls often struggle with missed-call tracking, lead assignment, follow-up management, and communication visibility. Traditional CRM systems do not always provide seamless integration between phone call activity and lead management, making it difficult to track customer interactions and maintain consistent follow-ups across teams and branches.",

    solution:
      "Designed and developed a multi-tenant call tracking and lead management ecosystem consisting of a web-based CRM platform, RESTful backend APIs, and a native Android application. The system captures and categorizes call activities, converts customer interactions into manageable leads, supports automated follow-up workflows, and provides centralized visibility into business communication activities across multiple users, branches, and devices.",

    role: "Full-Stack Application Development, Backend Architecture, REST API Development, Multi-Tenant System Design, Database Architecture, Android Application Development, Real-Time Notifications, Background Task Processing, Third-Party Integrations, Server Deployment, and Production Infrastructure Management.",

    stack: [
      // Backend
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Celery",
      "Redis",
      "RESTful APIs",
      "JWT Authentication",

      // Frontend
      "JavaScript",
      "React.js",

      // Android Development
      "Kotlin",
      "Jetpack Compose",
      "Android SDK",
      "Kotlin Coroutines",
      "Kotlin Flow",
      "Koin",
      "Retrofit",
      "OkHttp",
      "Glide",
      "Room Database",

      // Integrations & Notifications
      "Twilio",
      "Firebase",
      "Firebase Cloud Messaging (FCM)",

      // DevOps & Infrastructure
      "Docker",
      "Nginx",
      "Git",
      "GitHub Actions",
    ],

    features: [
      "Multi-tenant architecture supporting multiple businesses with isolated operational data",
      "Centralized call tracking for incoming, outgoing, missed, and rejected calls",
      "Automated call activity synchronization between Android devices and the backend",
      "Lead creation and management from customer call interactions",
      "Intelligent lead assignment and distribution across branches and teams",
      "Customer profile and interaction history management",
      "Lead follow-up scheduling and automated reminder notifications",
      "Branch-wise and team-wise lead management",
      "Real-time dashboard analytics and business activity monitoring",
      "Device registration, authentication, and multi-device management",
      "Firebase Cloud Messaging for real-time notifications and background alerts",
      "Background synchronization and pending activity management",
      "Role-based access control and business-level data separation",
      "RESTful API architecture for seamless web and Android communication",
      "Scalable background task processing using Celery and Redis",
      "Secure authentication and API communication",
    ],

    screenshots: [
      {
        src: "/images/projects/dashboardanalytics.png",
        alt: "MasterCall business dashboard and call analytics",
        caption: "Business Dashboard & Call Analytics",
      },
      {
        src: "/images/projects/MasterCall Glassmorphism Features Grid.png",
        alt: "MasterCall platform features and capabilities",
        caption: "Platform Features & Capabilities",
      },
    ],

    liveUrl: "https://mastercall.in/",
    featured: true,
    isPlaceholder: false,
  },

  {
    id: "proj-spaadvisor",
    slug: "spaadvisor-wellness-discovery",
    title: "SpaAdvisor – Spa & Wellness Discovery Platform",
    category: "full-stack",
    categoryLabel: "Full-Stack Applications",
    year: "2025",
    clientType: "Spa & Wellness Industry",

    shortSummary:
      "A comprehensive spa and wellness discovery platform connecting customers with wellness businesses through service discovery, online bookings, memberships, and integrated payment solutions.",

    businessProblem:
      "Spa and wellness businesses need a centralized digital platform to improve their online visibility, manage services and bookings, acquire customers, and streamline business operations. Customers need a convenient way to discover spas, explore services, compare offerings, and make online bookings.",

    solution:
      "Developed a full-stack spa and wellness discovery platform featuring business listings, location-based service discovery, online booking workflows, customer and business management, subscription plans, integrated payment processing, and real-time notifications. The platform provides businesses with digital tools to manage their operations while delivering a seamless booking experience for customers.",

    role: "Full-Stack Web Application Development, Backend API Development, Database Design, Third-Party API Integrations, Payment Gateway Integration, Real-Time Communication, Deployment, and Production Infrastructure Management.",

    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "Material-UI",
      "Socket.IO",
      "AWS S3",
      "RESTful APIs",
      "Payment Gateway Integration",
      "SMS Gateway Integration",
      "Email Service Integration",
      "WhatsApp Integration",
      "CRM Integration",
      "Docker",
      "Nginx",
      "Git",
      "GitHub Actions",
    ],

    features: [
      "Spa and wellness business discovery with dedicated business profile pages",
      "Location-based search and service discovery",
      "Advanced search and business listing navigation",
      "Detailed service catalogs with pricing and descriptions",
      "Online appointment booking and enquiry management",
      "Customer registration, authentication, and account management",
      "Business registration and profile management",
      "Service, availability, and booking management for businesses",
      "Business membership and subscription management",
      "Integrated payment processing and booking invoicing",
      "Automated SMS and email notifications",
      "WhatsApp and CRM integrations for customer communication",
      "Real-time booking updates and notifications using Socket.IO",
      "Cloud-based media and image management using AWS S3",
    ],

    screenshots: [
      {
        src: "/images/projects/spaadvisor.png",
        alt: "SpaAdvisor platform dashboard",
        caption: "Platform Dashboard",
      },
      {
        src: "/images/projects/spaadvisor-business-listing.png",
        alt: "SpaAdvisor spa and wellness business listings",
        caption: "Business Discovery & Listings",
      },
      {
        src: "/images/projects/spaadvisor-service-detail.png",
        alt: "SpaAdvisor service details and information",
        caption: "Service Details",
      },
      {
        src: "/images/projects/spaadvisor-booking.png",
        alt: "SpaAdvisor online appointment booking interface",
        caption: "Online Booking",
      },
      {
        src: "/images/projects/spaadvisor-payment.png",
        alt: "SpaAdvisor integrated payment interface",
        caption: "Payment Integration",
      },
    ],

    liveUrl: "https://spaadvisor.in/",
    featured: true,
    isPlaceholder: false,
  },


{
  id: "proj-workspa",
  slug: "workspa-spa-recruitment",
  title: "WorkSpa – Spa Jobs & Recruitment Platform",
  category: "full-stack",
  categoryLabel: "Full-Stack Applications",
  year: "2026",
  clientType: "Recruitment & Wellness Industry",

  shortSummary:
    "A live recruitment platform dedicated to the spa and wellness industry, connecting employers with qualified candidates through location-based job discovery and streamlined application processes.",

  businessProblem:
    "Spa and wellness businesses often struggle to find suitable professionals, while job seekers face difficulties discovering relevant opportunities based on their skills, preferred roles, and locations.",

  solution:
    "Developed a specialized recruitment platform that enables spa businesses to showcase vacancies and helps candidates discover opportunities through role-based and location-based search, detailed job listings, and structured application workflows.",

  role:
    "Full-Stack Web Application Development",

  stack: [
    "React",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Tailwind CSS",
    "Vite",
    "REST API",
    "Swagger UI"
  ],

  features: [
    "Job listings with detailed vacancy information",
    "Role-based and location-based job search",
    "Dedicated spa industry job categories",
    "Candidate job application workflows",
    "Employer recruitment information and job discovery",
    "Location-based vacancy discovery",
    "Responsive user interface for desktop and mobile",
  ],

  screenshots: [
    {
      src: "/images/projects/workspa-job-listings.png",
      alt: "WorkSpa recruitment platform displaying available spa job listings",
      caption: "Job Listings & Discovery",
    },
    {
      src: "/images/projects/workspa-job-detail.png",
      alt: "Detailed job description with candidate application options",
      caption: "Job Details & Applications",
    },
    {
      src: "/images/projects/workspa-employer-info.png",
      alt: "WorkSpa employer information and recruitment interface",
      caption: "Employer Recruitment",
    },
    {
      src: "/images/projects/workspa-application-journey.png",
      alt: "Candidate job application workflow on WorkSpa",
      caption: "Candidate Application Workflow",
    },
    {
      src: "/images/projects/workspa-location-search.png",
      alt: "Location-based job search interface for spa industry vacancies",
      caption: "Location-Based Job Search",
    },
  ],

  liveUrl: "https://workspa.in/",
  featured: true,
  isPlaceholder: false,
},



{
  id: "proj-disha-attendance",
  slug: "disha-employee-attendance-crm",
  title: "Disha Online Solution – Employee Attendance CRM",
  category: "full-stack",
  categoryLabel: "Full-Stack Applications",
  year: "2026", // TODO: Confirm exact year
  clientType: "Internal Company Operations",
  shortSummary:
    "A comprehensive employee attendance and HR operations system supporting ZKTeco biometric-device integration, office-based records and real-time monitoring.",
  businessProblem:
    "Organizations needed reliable attendance records and a consistent workflow for mapping biometric-device punches to employees across offices.",
  solution:
    "Developed a Django and React attendance application with employee and device mapping, push/fetch synchronization, role-based access, reports and real-time updates.",
  role: "Full-stack backend integration and production deployment engineering",
  stack: [
    "Python",
    "Django",
    "Django REST Framework",
    "React",
    "PostgreSQL",
    "Redis",
    "WebSockets",
    "ZKTeco",
  ],
  features: [
    "JWT authentication and role-based access",
    "Employee and office management",
    "ZKTeco biometric punch synchronization",
    "Real-time attendance updates",
    "Employee and device identity mapping",
    "Attendance reports and analytics",
    "Professional PDF document generation",
  ],
  screenshots: [
    {
      src: "/images/projects/disha-attendance-dashboard.png",
      alt: "Disha Online Solution employee attendance dashboard",
      caption: "Attendance Dashboard & Analytics",
    },
   {
      src: "/images/projects/disha-attendance-reports.png",
      alt: "Disha Online Solution attendance reports and analytics",
      caption: "Attendance Reports & Analytics",
   }
  ],
  // GitHub: https://github.com/bkbimal250/hrpayroll#employee-attendance-system
  isPrivate: true,
  privateNote:
    "Production access is private; a public source repository is provided for technical reference.",
  featured: true,
  isPlaceholder: false,
},


  {
    id: "proj-internal-chat",
    slug: "internal-business-chat-application",
    title: "Internal Chat – Business Messaging Application",
    category: "full-stack",
    categoryLabel: "Full-Stack Applications",
    year: "2026", // TODO: Confirm year
    clientType: "Internal Team Communication",
    shortSummary:
      "An internal chat application project focused on communication between team members.",
    businessProblem:
      "Teams need a dedicated space for work-related conversations and coordination.",
    solution:
      "Developed an internal messaging application. Confirm the deployed architecture and supported chat features from the repository before publishing detailed claims.",
    role: "Application development; confirm exact responsibilities",
    stack: [], // TODO: Verify from GitHub repository
    features: [
      "Internal team messaging workflow",
      "Business-focused communication interface",
    ],
    screenshots: [],
    // GitHub: https://github.com/bkbimal250/internal_chat_app
    isPrivate: true,
    privateNote:
      "Internal application; repository provided, public deployment not confirmed.",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "proj-pixinit",
    slug: "pixinit-ssd-testing-utility",
    title: "PIXINIT – SSD & NVMe Testing Utility",
    category: "full-stack", // Compatibility fallback; ideally use a new 'desktop' category
    categoryLabel: "Desktop Applications",
    year: "2026", // TODO: Confirm release year
    clientType: "Windows Desktop Utility",
    shortSummary:
      "A Windows desktop utility project for SSD health information and storage performance benchmarking.",
    businessProblem:
      "Users need understandable SSD health information and repeatable storage performance tests without manually combining multiple utilities.",
    solution:
      "Built a desktop-oriented workflow for reviewing drive information and running sequential and random storage benchmark tests.",
    role: "Desktop application development and benchmarking implementation",
    stack: ["C#", "WPF", ".NET"], // Confirm current target framework and release details
    features: [
      "SSD and NVMe information display",
      "Sequential read and write benchmark workflows",
      "Random read and write benchmark workflows",
      "Benchmark results presentation",
    ],
    screenshots: [],
    // GitHub: https://github.com/bkbimal250/ssdtestingapp/blob/main/README.md
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "proj-bimalglobal",
    slug: "bimal-global-corporate-website",
    title: "Bimal Global – Corporate Website",
    category: "websites",
    categoryLabel: "Websites",
    year: "2026", // TODO: Confirm launch year
    clientType: "Own Business Website",
    shortSummary:
      "The official Bimal Global website showcasing web development, digital services and business enquiry channels.",
    businessProblem:
      "A growing digital services business needs a clear online presence that explains its offerings and captures enquiries.",
    solution:
      "Created a responsive business website with service information and contact enquiry functionality.",
    role: "Website development and maintenance",
    stack: ["React", "Vite", "TypeScript"], // Based on the existing project described in this conversation
    features: [
      "Business service presentation",
      "Responsive website experience",
      "Contact enquiry form",
      "Deployment on Vercel",
    ],
    screenshots: [],
    liveUrl: "https://bimalglobal.com/",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "proj-royal-oaks-thane",
    slug: "royal-oaks-spa-thane-website",
    title: "Royal Oaks Spa Thane – Business Website",
    category: "websites",
    categoryLabel: "Websites",
    year: "2026", // TODO: Confirm launch year
    clientType: "Spa Business – India",
    shortSummary:
      "A spa business website for Royal Oaks Spa Thane, part of the wider collection of wellness websites developed for Indian businesses.",
    businessProblem:
      "A local spa business needs a discoverable website to present its brand, services and contact information.",
    solution:
      "Delivered a dedicated spa web presence. Verify the live page content and current features before adding detailed claims.",
    role: "Website development; confirm project scope",
    stack: [], // TODO: Confirm
    features: [
      "Dedicated spa business website",
      "Brand and service presentation",
      "Customer contact journey",
    ],
    screenshots: [],
    liveUrl: "https://royaloakspathane.com/",
    // Alternate domain supplied by owner: https://royaloakspathane.in/
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "proj-manchester-spa-dubai",
    slug: "manchester-spa-dubai-website",
    title: "Manchester Spa Dubai – Business Website",
    category: "websites",
    categoryLabel: "Websites",
    year: "2026", // TODO: Confirm launch year
    clientType: "Spa Business – Dubai, UAE",
    shortSummary:
      "A spa and wellness business website serving customers in Dubai, showcasing services and customer contact options.",
    businessProblem:
      "A spa business in a competitive local market needs an online destination for service discovery and customer enquiries.",
    solution:
      "Developed a spa-focused marketing website with business information and enquiry-oriented calls to action.",
    role: "Website development; confirm project scope",
    stack: [], // TODO: Confirm
    features: [
      "Spa service presentation",
      "Business information and contact pathways",
      "Customer enquiry or booking calls to action",
    ],
    screenshots: [],
    liveUrl: "https://www.manchesterspadubai.com/",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "proj-royal-bliss-dubai",
    slug: "royal-bliss-spa-dubai-website",
    title: "Royal Bliss Spa Dubai – Wellness Landing Page",
    category: "websites",
    categoryLabel: "Websites",
    year: "2026", // TODO: Confirm launch year
    clientType: "Spa Business – Dubai, UAE",
    shortSummary:
      "A Dubai-focused spa landing page presenting wellness services and customer booking or contact options.",
    businessProblem:
      "A local wellness business needs a clear digital page for prospective customers searching for spa services in Dubai.",
    solution:
      "Created a focused spa service page with treatment information and customer enquiry pathways.",
    role: "Website development; confirm project scope",
    stack: [], // TODO: Confirm
    features: [
      "Spa and wellness service content",
      "Location-oriented service landing page",
      "Customer contact and booking calls to action",
    ],
    screenshots: [],
    liveUrl: "https://royalblissspa.com/spa-in-dubai/",
    featured: false,
    isPlaceholder: false,
  },
];

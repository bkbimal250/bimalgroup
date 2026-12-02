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
  id: "proj-chat-application",
  slug: "internal-business-chat-application",
  title: "MiChat – Internal Business Messaging",
  category: "full-stack",
  categoryLabel: "Full-Stack Applications",
  year: "2026", // Verify this is the launch/completion year, not just the documentation year.
  clientType: "Internal Team Communication",
  shortSummary:
    "An internal collaboration platform for employee messaging, media sharing, presence, and calls.",
  businessProblem:
    "Teams need a dedicated space for work-related conversations and coordination.",
  solution:
    "Built an internal messaging platform with web and Flutter clients, a Fastify API, PostgreSQL persistence, and authenticated WebSocket-based realtime updates.",
  role: "Application development; specific responsibilities not documented",
  stack: [
    "Node.js",
    "Fastify",
    "Drizzle ORM",
    "PostgreSQL",
    "React",
    "Vite",
    "TanStack Query",
    "Zustand",
    "Flutter",
    "Riverpod",
    "Drift",
    "WebSockets",
    "JWT",
    "Docker Compose",
    "Nginx",
    "GitHub Actions",
    "GHCR",
    "S3-compatible object storage",
  ],
  features: [
    "Direct and group messaging",
    "Media sharing with presigned uploads",
    "Presence, typing indicators, and message receipts",
    "Phone OTP and password-based authentication",
    "Session and device management",
    "Push notification integration",
    "Audio-call integration",
    "Web and Android/iOS clients",
  ],
  screenshots: [
    {
      src: "/images/projects/internal-chat-dashboard.png",
      alt: "MiChat dashboard and messaging interface",
      caption: "Messaging Dashboard",
    },
    {
      src: "/images/projects/internal-chat-features.png",
      alt: "MiChat messaging and collaboration features",
      caption: "Collaboration Features",
    },
  ],
  // GitHub: https://github.com/bkbimal250/internal_chat_app
  isPrivate: true,
  privateNote:
    "An internal employee collaboration platform; a public deployment is not confirmed.",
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
    screenshots: [
      {
        src: "/images/projects/pixinit-dashboard.png",
        alt: "PIXINIT SSD testing utility dashboard",
        caption: "SSD Testing Dashboard",
      },
      {
        src: "/images/projects/pixinit-benchmark-results.png",
        alt: "PIXINIT benchmark results display",
        caption: "Benchmark Results",
      }
    ],
    // GitHub: https://github.com/bkbimal250/ssdtestingapp/blob/main/README.md
    featured: true,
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
    stack: [
      "React","next.js","TypeScript","Tailwind CSS","Vite"
    ], // TODO: Confirm
    features: [
      "Dedicated spa business website",
      "Brand and service presentation",
      "Customer contact journey",
      "Enquiry and booking calls to action",
      "Responsive design for desktop and mobile",
      "SEO-friendly structure and metadata",
      "Performance optimization for fast loading",
    ],
    screenshots: [
      {
        src: "/images/projects/royal-oaks-thane-website.png",
        alt: "Royal Oaks Spa Thane business website",
        caption: "Business Website",
      },
      {
        src: "/images/projects/royal-oaks-thane-services.png",
        alt: "Royal Oaks Spa Thane services and offerings",
        caption: "Services & Offerings",
      },
      {
        src: "/images/projects/royal-oaks-thane-contact.png",
        alt: "Royal Oaks Spa Thane contact and enquiry interface",
        caption: "Contact & Enquiry",
      }
    ],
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
    stack: [
      "React",
      "next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vite"
    ], // TODO: Confirm
    features: [
      "Spa service presentation",
      "Business information and contact pathways",
      "Customer enquiry or booking calls to action",
    ],
    screenshots: [
      {
        src: "/images/projects/manchester-spa-dubai-website.png",
        alt: "Manchester Spa Dubai business website", 
        caption: "Business Website",
      },
      {
        src: "/images/projects/manchester-spa-dubai-services.png",
        alt: "Manchester Spa Dubai services and offerings",
        caption: "Services & Offerings",
      }
     
    ],
    liveUrl: "https://www.manchesterspadubai.com/",
    featured: false,
    isPlaceholder: false,
  },


  {
  id: "proj-mastercall-android-app",
  slug: "mastercall-android-app",
  title: "MasterCall – Android App",
  category: "mobile",
  categoryLabel: "Mobile Apps",
  year: "2026",
  clientType: "Business Operations – Android",
  shortSummary:
    "An Android app for branch managers to securely register devices, collect and sync call logs, and monitor device health.",
  businessProblem:
    "Branch teams need a dependable way to capture call activity and keep device status and call records synchronized with a central backend.",
  solution:
    "Built an Android application with manager authentication, secure device registration, local call-log storage, background synchronization, device health reporting, and push notifications.",
  role: "Android application development",
  stack: [
    "Kotlin",
    "Jetpack Compose",
    "Android SDK",
    "Room",
    "Retrofit",
    "OkHttp",
    "WorkManager",
    "Hilt",
    "Firebase Cloud Messaging",
    "Firebase Crashlytics",
    "AndroidX Security Crypto"
  ],
  features: [
    "Password and OTP authentication with role validation",
    "Secure device registration and credential storage",
    "Local call-log storage with non-destructive database migration",
    "Background call-log sync with batching, retry tracking, and manual recovery",
    "Device heartbeat reporting for battery, storage, and app version",
    "Push notifications, including sync-related alerts"
  ],
  screenshots: [
    {
      src: "/images/projects/mastercall-android-app.png",
      alt: "MasterCall Android app interface",
      caption: "App Interface"
    },
    {
      src: "/images/projects/mastercall-android-app-sync.png",
      alt: "MasterCall Android app synchronization interface",
      caption: "Sync Interface"
    },
    {
      src: "/images/projects/mastercall-android-app-device-health.png",
      alt: "MasterCall Android app device health interface",
      caption: "Device Health Interface"
    }
  ],
  liveUrl: "https://mastercall.in/download",
  featured: false,
  isPlaceholder: false
},

{
  "id": "proj-business-chat-application",
  "slug": "business-chat-application",
  "title": "Business Chat Application",
  "category": "mobile",
  "categoryLabel": "Mobile Apps",
  "year": "2026",
  "clientType": "Internal Team Communication",
  "shortSummary": "A mobile application for real-time team messaging, media sharing, and workplace coordination.",
  "businessProblem": "Employees need a secure, dedicated platform for work-related conversations and team coordination.",
  "solution": "Developed a cross-platform mobile application with Flutter and integrated it with a Fastify backend, PostgreSQL database, WebSockets, and media upload services for real-time communication.",
  "role": "Mobile application development and backend integration",
  "stack": [
    "Flutter",
    "Dart",
    "Fastify",
    "PostgreSQL",
    "WebSockets",
    "JWT",
    "Riverpod",
    "Drift",
    "Push Notifications"
  ],
  "features": [
    "Direct and group messaging",
    "Media sharing with presigned uploads",
    "Presence, typing indicators, and read receipts",
    "Phone OTP and password-based authentication",
    "Session and device management",
    "Push notifications",
    "Audio-call integration"
  ],
  "screenshots": [
    {
      "src": "/images/projects/business-chat-application.png",
      "alt": "Business Chat Application messaging dashboard",
      "caption": "Messaging Dashboard"
    },
    {
      "src": "/images/projects/business-chat-application-features.png",
      "alt": "Business Chat Application collaboration features",
      "caption": "Collaboration Features"
    }
  ],
  "isPrivate": true,
  "privateNote": "Internal employee collaboration platform. Source code and public deployment are currently restricted.",
  "featured": false,
  "isPlaceholder": false
}

];




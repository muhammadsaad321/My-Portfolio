/**
 * =========================================================================
 * MUHAMMAD SAAD - CENTRAL PORTFOLIO DATA REGISTRY
 * =========================================================================
 */

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'PHP / Laravel' | '.NET / C#' | 'Enterprise Systems';
  featured?: boolean;
  role: string;
  year: string;
  impactMetrics: string;
  summary: string;
  architectureDetails: string[];
  keyEndpoints: { method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'; path: string; description: string }[];
  tags: string[];
  image: string;
  gallery?: string[];
  videoPreview?: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: {
    problemStatement: string;
    solutionArchitecture: string;
    databaseDesign: string;
    performanceHighlights: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  keyContributions: string[];
  techStack: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Muhammad Saad",
    monogram: "MS.",
    title: "Senior PHP & .NET Backend Architect",
    specialty: "High-Throughput APIs, Distributed Caching & Enterprise Architecture",
    location: "Karachi, Sindh, Pakistan",
    timezone: "Asia/Karachi",
    email: "devsaadhp@gmail.com",
    availability: "Available for Contracts & Remote Engineering",
    yearsExperience: "2+",
    productionProjectsCount: "15+",
    apiReliability: "99.9%",
    gpa: "3.52",
    education: {
      degree: "BS Software Engineering",
      institution: "University of Sindh",
      years: "2022 — 2026",
      gpa: "3.52 / 4.00",
      status: "Graduated with Honors"
    },
    resumePath: "/Muhammad_Saad_Resume.pdf",
    portraitImage: "/images/me.jpg",
    portraitFallback: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      email: "mailto:devsaadhp@gmail.com"
    },
    bio: "Backend developer dedicated to crafting resilient, clean-architecture APIs and distributed systems across the .NET and PHP/Laravel ecosystems. Specializing in high-concurrency database schema modeling, idempotent financial payment pipelines, and multi-tenant architectures."
  },

  metrics: [
    { label: "Production Systems", value: "15+", target: 15, suffix: "+", decimals: 0, sublabel: "APIs & Core Backends" },
    { label: "Years Experience", value: "2+", target: 2, suffix: "+", decimals: 0, sublabel: "Continuous Production" },
    { label: "API Reliability", value: "99.9%", target: 99.9, suffix: "%", decimals: 1, sublabel: "Zero-Downtime Deploys" },
    { label: "BS SE Academic GPA", value: "3.52", target: 3.52, suffix: "", decimals: 2, sublabel: "Honors Graduate" },
  ],

  techStackMarquee: [
    { name: "ASP.NET Core 8", category: "Framework" },
    { name: "C#", category: "Language" },
    { name: "PHP 8.3", category: "Language" },
    { name: "Laravel 11", category: "Framework" },
    { name: "SQL Server", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Redis Distributed Cache", category: "In-Memory" },
    { name: "CQRS & MediatR", category: "Architecture" },
    { name: "Repository Pattern", category: "Clean Code" },
    { name: "Docker Containerization", category: "DevOps" },
    { name: "WebSockets & SignalR", category: "Realtime" },
    { name: "Stripe & Escrow Gateways", category: "Fintech" },
    { name: "Azure & AWS Cloud", category: "Cloud" },
    { name: "Firebase Cloud Messaging", category: "Push Services" },
  ],

  projects: [
    {
      id: "event-management",
      title: "Event Management & Ticketing Engine",
      tagline: "Ticketing, attendee identity & live capacity control",
      category: "Enterprise Systems",
      featured: true,
      role: "Lead Backend Architect",
      year: "2024 — 2025",
      impactMetrics: "Sub-30ms seat reservation & QR check-in at scale",
      summary: "Full-stack event infrastructure: registration, dynamic seat tiers, QR badges, automated notification webhooks and live attendance analytics.",
      architectureDetails: [
        "Distributed lock mechanisms preventing duplicate seat booking during simultaneous high-demand launches",
        "Clean Repository pattern abstracting event entity relationships and attendee rosters",
        "Encrypted QR passport generation with verification endpoints for instant venue check-in",
        "Async queue workers dispatching confirmation receipts and calendar ICS invite syncs"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/events/reserve-seat", description: "Atomic seat lock reservation with 10-minute payment countdown timeout" },
        { method: "POST", path: "/api/v1/tickets/verify-pass", description: "High-speed barcode/QR scanner verification endpoint returning attendee credential state" },
        { method: "GET", path: "/api/v1/analytics/realtime-occupancy", description: "Live Redis cached stream of checked-in guests vs capacity" }
      ],
      tags: ["Enterprise Systems", "Laravel", "PostgreSQL", "Redis Locks", "QR Verification", "REST APIs"],
      image: "/projects/event-management-1.jpg",
      gallery: [
        "/projects/event-management-1.jpg",
        "/projects/event-management-2.jpg",
        "/projects/event-management-3.jpg"
      ],
      videoPreview: "/videos/event-management.webm",
      liveUrl: "https://event-managment-roan.vercel.app/",
      caseStudy: {
        problemStatement: "Popular corporate events caused race-condition double bookings when multiple attendees selected the same VIP seats simultaneously.",
        solutionArchitecture: "Engineered a Redis-backed atomic reservation state machine. Seats are temporarily locked for 10 minutes upon selection and finalized on checkout confirmation.",
        databaseDesign: "PostgreSQL with composite indexes on event_id, tier_id, and reservation_status with transactional row locks.",
        performanceHighlights: "Zero double-booking occurrences during 3,000 concurrent user seat reservation stress tests."
      }
    },
    {
      id: "calbra-sourcing-main",
      title: "Calbra Sourcing — Global Enterprise Platform",
      tagline: "Global sourcing, procurement & trade orchestration",
      category: "Enterprise Systems",
      featured: false,
      role: "Lead Backend Architect",
      year: "2024 — 2025",
      impactMetrics: "Supplier-to-buyer matching resolved in under 30ms",
      summary: "A global sourcing hub for contract manufacturing, verified supplier capabilities, multi-currency quotes and freight tracking.",
      architectureDetails: [
        "Distributed microservice architecture decoupling quote evaluation, factory validation, and payment settlement",
        "Encrypted multi-tenant document vault protecting proprietary product CAD drawings and bills of materials",
        "High-performance PostgreSQL relational schema with spatial logistics routing integration",
        "Real-time event-driven notifications alerting buyers of manufacturing stage certifications"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/sourcing/request-catalog", description: "Streams certified factory clusters matching technical requirement parameters" },
        { method: "POST", path: "/api/v1/rfq/instant-quote", description: "Automated tariff, shipping, and production estimation calculation endpoint" },
        { method: "GET", path: "/api/v1/shipments/realtime-status", description: "Live tracking webhook endpoint aggregating international freight logistics status" }
      ],
      tags: ["Enterprise Systems", "ASP.NET Core", "PostgreSQL", "B2B Trade", "Microservices", "REST APIs"],
      image: "/projects/calbra-main-1.jpg",
      gallery: [
        "/projects/calbra-main-1.jpg",
        "/projects/calbra-main-2.jpg",
        "/projects/calbra-main-3.jpg"
      ],
      videoPreview: "/videos/calbra-sourcing-main.webm",
      liveUrl: "https://calbra-sourcing.vercel.app/",
      caseStudy: {
        problemStatement: "Enterprise clients required a reliable global platform to discover vetted manufacturing vendors and track cross-border orders without third-party broker opacity.",
        solutionArchitecture: "Built a consolidated B2B trade architecture featuring supplier capability auditing, encrypted contract document vaults, and automated payment escrow triggers.",
        databaseDesign: "PostgreSQL with connection pooling, jsonb technical specification indexes, and audit-logged financial mutations.",
        performanceHighlights: "Delivered 99.9% uptime with sub-30ms API responses across global buyer timezones."
      }
    },
    {
      id: "calbra-sourcing-portal",
      title: "Calbra Sourcing — Global B2B Procurement Platform",
      tagline: "Verified B2B sourcing & order lifecycle",
      category: "Enterprise Systems",
      featured: false,
      role: "Lead Backend Architect",
      year: "2024 — 2025",
      impactMetrics: "RFQ turnaround cut from 4 days to under 4 business hours",
      summary: "A procurement marketplace linking buyers to certified factories, with instant RFQs, automated BOM parsing, milestone tracking and a secure document vault.",
      architectureDetails: [
        "Clean Onion Architecture separating procurement domain logic from external cloud storage & notifications",
        "Encrypted document vault guaranteeing trade secret blueprints & CAD drawings remain tamper-proof",
        "Webhook event bus dispatching automated milestone updates via SMS and email upon factory stage sign-offs",
        "Redis cached catalog queries delivering sub-20ms search across 50,000+ manufacturing SKU variants"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/rfq/submit-spec", description: "Parses technical BOM files and broadcasts inquiry to matching factory clusters" },
        { method: "GET", path: "/api/v1/milestones/tracking", description: "Returns verified production milestone photos and inspection certificates" },
        { method: "POST", path: "/api/v1/orders/escrow-hold", description: "Idempotent financial deposit escrow hold linked to manufacturing inspection milestones" }
      ],
      tags: ["ASP.NET Core", "C#", "Clean Architecture", "B2B Sourcing", "Document Escrow", "Enterprise"],
      image: "/projects/calbra-portal-1.jpg",
      gallery: [
        "/projects/calbra-portal-1.jpg",
        "/projects/calbra-portal-2.jpg",
        "/projects/calbra-portal-3.jpg"
      ],
      videoPreview: "/videos/calbra-sourcing-portal.webm",
      liveUrl: "https://calbra-sourcing-1.vercel.app/",
      caseStudy: {
        problemStatement: "International enterprise buyers suffered from opacity in overseas manufacturing stages and delayed quotation turnarounds.",
        solutionArchitecture: "Constructed an automated RFQ aggregation engine with real-time milestone telemetry, verified digital inspection uploads, and automated webhook alerts.",
        databaseDesign: "PostgreSQL with jsonb metadata columns for variable factory equipment specifications and partitioned order logs.",
        performanceHighlights: "Maintained 99.9% uptime and sub-30ms response times across international timezones."
      }
    },
    {
      id: "sixxcrew-fanhub",
      title: "MSG SixxCrew FanHub Plus",
      tagline: "Tiered fan community & exclusive media vault",
      category: "PHP / Laravel",
      featured: false,
      role: "Full-Stack Backend Architect",
      year: "2024 — 2025",
      impactMetrics: "Live engagement telemetry for thousands of concurrent members",
      summary: "Members-only community with tiered subscriptions, media streaming, live polls, comment hubs and rewards.",
      architectureDetails: [
        "Laravel 11 REST API with JWT token rotation and device session revocation",
        "Redis Pub/Sub channels powering real-time chat interactions and community poll counts",
        "Stripe subscription webhooks with automated membership grace periods and tier upgrades",
        "Cloudflare CDN edge cache integration delivering low-latency media delivery worldwide"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/members/stream-access", description: "Validates active subscription entitlement before generating signed media CDN token" },
        { method: "POST", path: "/api/v1/community/live-reaction", description: "High-throughput Redis counter incrementing fan voting telemetry in real-time" }
      ],
      tags: ["Laravel 11", "PHP 8.3", "WebSockets", "Redis Pub/Sub", "Stripe Subs", "FanHub"],
      image: "/projects/sixxcrew-1.jpg",
      gallery: [
        "/projects/sixxcrew-1.jpg",
        "/projects/sixxcrew-2.jpg",
        "/projects/sixxcrew-3.jpg"
      ],
      videoPreview: "/videos/sixxcrew-fanhub.webm",
      liveUrl: "https://msgsixxcrewfanhubplus.vercel.app/",
      caseStudy: {
        problemStatement: "Sudden drops of exclusive artist content caused server traffic surges, crashing traditional relational session stores.",
        solutionArchitecture: "Offloaded session validation and real-time interaction counters to an in-memory Redis cluster with CDN asset signing.",
        databaseDesign: "MySQL 8.0 with indexed fan tier tables and partitioned activity log archives.",
        performanceHighlights: "Handled 12,000 simultaneous live reaction bursts with zero dropped webhooks."
      }
    },
    {
      id: "mvmh",
      title: "My Very Many Hats (MVMH)",
      tagline: "High-concurrency scheduling & background jobs core",
      category: ".NET / C#",
      featured: false,
      role: "Lead Backend Architect",
      year: "2024",
      impactMetrics: "Sub-25ms p99 at 5,000 requests/second",
      summary: "Mission-critical API for multi-tenant schedules, automatic conflict resolution and lock-free background workers.",
      architectureDetails: [
        "Clean Onion Architecture separating domain logic from persistence mechanisms",
        "MediatR Command-Query Responsibility Segregation (CQRS) with pipeline validation behaviors",
        "Redis Distributed Cache-aside strategy with automatic cache stampede protection",
        "Entity Framework Core with compiled queries and partitioned SQL Server table structures"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/schedules/batch-sync", description: "Atomic batch schedule resolution with optimistic concurrency token" },
        { method: "GET", path: "/api/v1/profiles/telemetry", description: "Aggregated timeline metrics cached via distributed Redis layer" }
      ],
      tags: ["ASP.NET Core 8", "C#", "CQRS", "SQL Server", "Redis", "Docker"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/mvmh.webm",
      caseStudy: {
        problemStatement: "Users managing overlapping corporate calendars across distinct timezones generated significant write lock contentions.",
        solutionArchitecture: "Migrated procedural transactions to an asynchronous CQRS pipeline using MediatR. Implemented in-memory conflict detection prior to persistence.",
        databaseDesign: "SQL Server with temporal tables for automatic audit histories.",
        performanceHighlights: "99th percentile latency stabilized under 25ms during concurrent multi-tenant synchronization spikes."
      }
    },
    {
      id: "only-strength",
      title: "Only Strength (OS)",
      tagline: "Adaptive training engine with progressive analytics",
      category: "PHP / Laravel",
      featured: false,
      role: "Backend Engineer",
      year: "2024",
      impactMetrics: "99.4% Redis hit rate on member routine queries",
      summary: "Fitness SaaS engine automating progressive overload, adaptive workout trees, analytics and layered Redis caching.",
      architectureDetails: [
        "Repository & Service Layer abstraction keeping controllers lean and highly testable",
        "Redis Hash caching for member routine states reducing database query load",
        "Stripe Webhook integration with idempotent database transaction logging"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/routines/generate", description: "Generates personalized progressive overload matrices based on biometric data" }
      ],
      tags: ["Laravel 11", "PHP 8.3", "Redis", "MySQL", "Stripe API"],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/only-strength.webm",
      caseStudy: {
        problemStatement: "Athletes frequently queried historic volume analytics simultaneously during peak hours.",
        solutionArchitecture: "Engineered a pre-aggregated caching layer using Redis Hashes. Background queue workers compute rolling progress trends.",
        databaseDesign: "MySQL 8.0 with composite indexes on athlete_id and workout_date.",
        performanceHighlights: "Reduced average query execution time from 420ms to 8ms for dashboard metrics."
      }
    },
    {
      id: "rehab-portal",
      title: "Rehab Portal API",
      tagline: "Clinical rehab protocols & recovery tracking",
      category: ".NET / C#",
      featured: false,
      role: "API Architect",
      year: "2024",
      impactMetrics: "Zero vulnerabilities; full HIPAA audit trail coverage",
      summary: "HIPAA-conscious backend for protocol guides, therapist exercise trees and patient recovery tracking with strict audit logs.",
      architectureDetails: [
        "ASP.NET Core Web API built on Clean Architecture principles",
        "Role-Based Access Control (RBAC) with granular claims-based JWT verification",
        "Encrypted database columns for sensitive patient biometric information"
      ],
      keyEndpoints: [
        { method: "GET", path: "/api/v1/protocols/clinical-tree", description: "Fetches tiered physical therapy protocol workflows with versioning" }
      ],
      tags: ["ASP.NET Core", "C#", "Healthcare", "SQL Server", "Clean Architecture", "JWT"],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/rehab-portal.webm",
      caseStudy: {
        problemStatement: "Required medical data tracking that satisfied strict healthcare audit regulations without sacrificing doctor response speeds.",
        solutionArchitecture: "Implemented an EF Core interceptor that captures user context, IP address, and timestamp on every single entity mutation.",
        databaseDesign: "SQL Server with Always Encrypted columns for Personally Identifiable Information.",
        performanceHighlights: "Maintained <35ms endpoint responses while writing dual cryptographic audit records."
      }
    },
    {
      id: "barter-exchange",
      title: "Barter Exchange Engine",
      tagline: "Real-time multi-party trade graph matching",
      category: "PHP / Laravel",
      featured: false,
      role: "Backend Architect",
      year: "2024 — 2025",
      impactMetrics: "Circular trade detection across 50k items in under 180ms",
      summary: "Graph traversal resolves circular trade loops (A→B→C→A) in real time, backed by Redis pub/sub and distributed locks.",
      architectureDetails: [
        "Recursive Depth-First Search (DFS) loop detection for 3-party and 4-party trades",
        "Redis Distributed Locks ensuring item integrity during simultaneous atomic match confirmations",
        "WebSockets integration for immediate instant trade loop proposals to online parties"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/trades/discover-loops", description: "Executes graph loop matching for a specific listed asset against active listings" }
      ],
      tags: ["Laravel", "PHP", "Redis Locks", "Algorithms", "Graph Traversal", "Real-Time"],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/barter-exchange.webm",
      caseStudy: {
        problemStatement: "Direct bilateral bartering resulted in a low 4% match success rate for specialty equipment.",
        solutionArchitecture: "Designed a multi-party circular trade engine discovering 3-way and 4-way barter cycles.",
        databaseDesign: "PostgreSQL with state machine constraints enforcing trade step transitions.",
        performanceHighlights: "Redis distributed locks guarantee zero race conditions during simultaneous 3-party handshakes."
      }
    },
    {
      id: "air-closet",
      title: "Air Closet Multi-Tenant Engine",
      tagline: "Multi-tenant rental & inventory state machine",
      category: ".NET / C#",
      featured: false,
      role: "Enterprise .NET Architect",
      year: "2024",
      impactMetrics: "Isolated tenancy for 30+ luxury fashion hubs",
      summary: "Multi-tenant platform for peer-to-peer leasing, dry-cleaning states, damage-bond escrows and logistics scheduling.",
      architectureDetails: [
        "Schema-per-tenant isolation for enterprise security and strict database partitioning",
        "Finite State Machine (FSM) enforcing rental item lifecycles (Available -> Leased -> Cleaning -> Inspected)",
        "Stripe Connect custom escrow integration holding deposits until inspection approval",
        "Azure Blob Storage integration with CDN edge delivery for high-res garment telemetry"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/tenants/dispatch-rental", description: "FSM transition with escrow hold initialization and barcode dispatch" },
        { method: "GET", path: "/api/v1/inventory/status-matrix", description: "Multi-tenant real-time available stock matrix with reservations" }
      ],
      tags: ["ASP.NET Core", "C#", "Clean Architecture", "Multi-Tenant", "Azure Blob", "Stripe Escrow"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/air-closet.webm",
      caseStudy: {
        problemStatement: "Enterprise fashion brands required complete tenant data isolation while sharing central logistics tracking and payment clearing pipelines.",
        solutionArchitecture: "Implemented dynamic database schema switching in EF Core based on validated tenant JWT claims.",
        databaseDesign: "Multi-tenant SQL Server with separate database schemas per enterprise partner.",
        performanceHighlights: "Zero tenant cross-bleed with sub-30ms API dispatch time."
      }
    },
    {
      id: "ic-flow-hrm",
      title: "IC Flow HRM & Payroll Engine",
      tagline: "Automated payroll, tax & compliance pipeline",
      category: "Enterprise Systems",
      featured: false,
      role: "Backend Developer",
      year: "2024 — 2025",
      impactMetrics: "10k+ payslips settled in 45s in one atomic run",
      summary: "Payroll engine settling 10,000+ payslips atomically, with regional tax brackets, gratuity funds and leave deductions.",
      architectureDetails: [
        "Chunked queue workers processing bulk payroll runs asynchronously without server memory spikes",
        "PostgreSQL & SQL Server stored procedures ensuring transactional financial ledger integrity",
        "Role-Based Access Control (RBAC) across 40+ granular organizational tiers",
        "Streaming PDF generator delivering password-protected payslips directly to staff mailboxes"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/payroll/execute-run", description: "Triggers atomic batch calculation with tax deductions and bank ledger export" },
        { method: "GET", path: "/api/v1/reports/tax-compliance", description: "Generates regional tax compliance data with breakdown matrices" }
      ],
      tags: ["Laravel", "PostgreSQL", "RBAC Payroll", "Enterprise", "Queue Workers"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/ic-flow-hrm.webm",
      caseStudy: {
        problemStatement: "Legacy payroll runs took over 25 minutes to execute and occasionally failed mid-batch, causing double-deductions.",
        solutionArchitecture: "Re-engineered calculations into transactional stored procedures and chunked batch jobs wrapped in atomic database rollbacks.",
        databaseDesign: "PostgreSQL relational schemas with deep audit logging on all financial mutation triggers.",
        performanceHighlights: "Processing time reduced from 25 minutes down to 45 seconds for 10,000 corporate records."
      }
    },
    {
      id: "home-plate",
      title: "Home Plate Delivery Routing",
      tagline: "Geospatial fleet dispatch & live checkout",
      category: ".NET / C#",
      featured: false,
      role: "Backend Engineer",
      year: "2023 — 2024",
      impactMetrics: "2-second live heartbeat for 400+ couriers",
      summary: "Hyper-local delivery routing with geospatial indexing, prep telemetry and automated payout splits.",
      architectureDetails: [
        "SQL Server Spatial querying drivers within dynamic 5km delivery polygons",
        "SignalR WebSocket hubs broadcasting driver coordinate telemetry with minimal serialization overhead",
        "Checkout & payment integration handling driver cash collection and automated commission splits",
        "Background services monitoring kitchen prep telemetry for optimal driver pickup dispatch"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/dispatch/match-driver", description: "Calculates optimal driver assignment based on geospatial distance and idle time" },
        { method: "POST", path: "/api/v1/telemetry/heartbeat", description: "Ingests driver GPS coordinates and broadcasts to active order channels" }
      ],
      tags: ["ASP.NET Core", "C#", "Geospatial", "SignalR", "Payment Integration"],
      image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/home-plate.webm",
      caseStudy: {
        problemStatement: "Driver dispatch assignments previously suffered from a 30-second delay, leading to cold food complaints and courier idle time.",
        solutionArchitecture: "Built real-time SignalR hubs and geospatial SQL queries to compute closest idle drivers within milliseconds.",
        databaseDesign: "SQL Server Spatial indexes enabling microsecond distance polygon calculations.",
        performanceHighlights: "Average order dispatch latency dropped from 30 seconds to under 1.2 seconds."
      }
    },
    {
      id: "vantar-routing",
      title: "Vantar Routing Engine",
      tagline: "WebSocket telemetry, surge pricing & ride dispatch",
      category: "PHP / Laravel",
      featured: false,
      role: "Backend Specialist",
      year: "2023",
      impactMetrics: "Driver matches resolved in under 250ms",
      summary: "Ride-hailing engine matching drivers within 3km, with dynamic surge pricing and Firebase push fallbacks.",
      architectureDetails: [
        "Dynamic surge price algorithm factoring real-time ride request density vs. available drivers",
        "WebSockets telemetry channel streaming live driver coordinates to passenger mobile clients",
        "Firebase Cloud Messaging (FCM) fallback with priority queue workers for critical ride states",
        "Redis atomic sets managing driver availability state transitions"
      ],
      keyEndpoints: [
        { method: "POST", path: "/api/v1/rides/request-quote", description: "Computes dynamic fare estimate based on traffic, surge multiplier, and distance" },
        { method: "POST", path: "/api/v1/rides/confirm-booking", description: "Dispatches broadcast to closest 5 verified drivers with 15-second acceptance countdown" }
      ],
      tags: ["Laravel", "WebSockets", "Firebase", "Real-Time", "Redis"],
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
      videoPreview: "/videos/vantar-routing.webm",
      caseStudy: {
        problemStatement: "High concurrency spikes during rain or rush hours created severe API lag in driver dispatch notifications.",
        solutionArchitecture: "Decoupled ride broadcast queues into isolated Redis workers and implemented socket channels with FCM fallbacks.",
        databaseDesign: "MySQL with spatial indexing on driver geolocations.",
        performanceHighlights: "Maintained 250ms driver match response times even during 8x demand surges."
      }
    }
  ] as ProjectItem[],

  experience: [
    {
      id: "geeksroot",
      role: "Backend .NET & PHP Developer",
      company: "GeeksRoot",
      location: "Karachi, Pakistan",
      period: "Mar 2025 — Present",
      type: "Full-Time",
      summary: "Spearheading enterprise e-commerce API development, relational schema optimization, multi-provider payment gateway integrations (Stripe, PayPal, Local), and rigorous automated test suites.",
      keyContributions: [
        "Architected scalable RESTful and GraphQL endpoints serving 100k+ daily transactions with sub-40ms latency",
        "Refactored relational database schemas reducing query latency by 42% across core order processing tables",
        "Implemented idempotent payment processing handlers with automated reconciliation and webhook verification",
        "Enforced DDD and clean repository patterns across multi-tier enterprise microservices"
      ],
      techStack: [".NET 8", "C#", "Laravel 11", "SQL Server", "Redis", "Docker", "Stripe API"]
    },
    {
      id: "icreativez",
      role: "Backend .NET / PHP Developer",
      company: "ICreativez",
      location: "Karachi, Pakistan",
      period: "Aug 2024 — Apr 2025",
      type: "Full-Time",
      summary: "Architected heavy HR & Payroll backend APIs with automated payroll runs, deep audit trail triggers, complex SQL Server stored procedures, and complex data migration pipelines.",
      keyContributions: [
        "Engineered SQL Server stored procedures and transactional triggers handling complex payroll and tax computations",
        "Built Role-Based Access Control (RBAC) authorization models across 40+ granular organizational tiers",
        "Optimized bulk report export routines with chunked memory streaming, preventing server RAM bottlenecks",
        "Created seamless data migration pipelines transferring legacy employee databases into modern relational architectures"
      ],
      techStack: ["ASP.NET Core", "Entity Framework Core", "SQL Server", "PHP", "PostgreSQL", "REST APIs"]
    },
    {
      id: "liftup-ai",
      role: "Web Developer & Technical Manager",
      company: "LiftUp AI, NIC Jamshoro",
      location: "Jamshoro, Pakistan",
      period: "2023 — 2024",
      type: "Contract",
      summary: "Delivered performant digital platforms, integrated tracking and growth analytics, and managed technical infrastructure and digital platform executions.",
      keyContributions: [
        "Built responsive client portals with high Core Web Vitals (98+ performance score)",
        "Automated lead capture workflows into CRM webhooks with zero data drop",
        "Coordinated technical sprints with multi-disciplinary engineering teams"
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Analytics", "REST APIs"]
    },
    {
      id: "freelance",
      role: "Independent Backend & System Architect",
      company: "Freelance & Consultancies",
      location: "Global Remote",
      period: "2022 — Present",
      type: "Freelance / Remote",
      summary: "Designed, engineered, and delivered 10+ custom web apps and bespoke backend architectures for clients across UAE, US, and Pakistan.",
      keyContributions: [
        "Delivered full-cycle SaaS architectures from database modeling to cloud containerization",
        "Executed zero-downtime database migrations and automated CI/CD pipeline deployments",
        "Integrated specialized third-party APIs (Stripe, Twilio, SendGrid, Firebase, WebSockets)"
      ],
      techStack: ["Laravel", ".NET Core", "MySQL", "AWS EC2/S3", "Docker", "Payment APIs"]
    }
  ] as ExperienceItem[],

  codeSnippets: {
    csharp: `// ASP.NET Core 8 - Clean CQRS Order Settlement Handler
public class SettleOrderCommandHandler : IRequestHandler<SettleOrderCommand, Result<OrderReceiptDto>>
{
    private readonly IOrderRepository _orderRepo;
    private readonly IPaymentGateway _paymentGateway;
    private readonly IDistributedCache _cache;

    public async Task<Result<OrderReceiptDto>> Handle(SettleOrderCommand cmd, CancellationToken ct)
    {
        var order = await _orderRepo.GetByIdWithItemsAsync(cmd.OrderId, ct);
        if (order == null) return Result.NotFound("Order not found");

        var paymentResult = await _paymentGateway.ProcessIdempotentChargeAsync(
            order.TotalAmount, cmd.IdempotencyKey, ct);

        if (!paymentResult.IsSuccess) return Result.Failure(paymentResult.Error);

        order.MarkAsPaid(paymentResult.TransactionId);
        await _orderRepo.SaveChangesAsync(ct);
        await _cache.RemoveAsync($"order_cache_{order.Id}", ct);

        return Result.Success(new OrderReceiptDto(order.Id, order.Status));
    }
}`,
    php: `<?php
// Laravel 11 - High-Throughput Redis Cache-Aside & Transactional Service
namespace App\\Services;

use App\\Repositories\\OrderRepository;
use Illuminate\\Support\\Facades\\DB;
use Illuminate\\Support\\Facades\\Redis;

class OrderSettlementService
{
    public function __construct(
        protected OrderRepository $orders,
        protected PaymentGateway $payments
    ) {}

    public function settle(int $orderId, string $idempotencyKey): array
    {
        return DB::transaction(function () use ($orderId, $idempotencyKey) {
            $order = $this->orders->lockForUpdate($orderId);
            
            $charge = $this->payments->chargeIdempotent(
                $order->total,
                $idempotencyKey
            );

            $order->update([
                'status' => 'settled',
                'transaction_id' => $charge->id
            ]);

            Redis::del("order:{$orderId}:summary");
            return ['status' => 'ok', 'order_id' => $orderId];
        });
    }
}`,
    architecture: `# Executive Architecture Specification
- Pattern: Clean Architecture (Domain -> Application -> Infrastructure -> Web)
- Message Bus: MediatR (In-Memory CQRS) / Redis Pub-Sub (Distributed)
- Persistence: Entity Framework Core 8 / Eloquent ORM with compiled SQL queries
- In-Memory Caching: Redis Cluster with cache-aside & stamped cache prevention
- Security: JWT Claims Bearer Auth, HMAC Webhook Signatures, Helmet Headers
- Latency Target: p99 < 30ms on read queries; p99 < 60ms on transactional writes`
  }
};

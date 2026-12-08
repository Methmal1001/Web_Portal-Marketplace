/**
 * Portfolio projects (dummy data).
 *
 * Every project uses the same structure so the data can later be served from an
 * API without changing the UI. Images live in /public/images/projects/<slug>/;
 * replace the placeholder mockups with real screenshots when available.
 *
 * demoUrl: set to a full URL (https://...) to open a live demo in a new tab.
 *          Leave empty to send visitors to the contact page to request a demo.
 */

export const projectCategories = [
  'Web Applications',
  'Mobile Applications',
  'Enterprise Solutions',
  'E-commerce',
  'AI & Automation',
  'Management Systems',
]

export const projectStatuses = ['Live', 'Completed', 'Beta', 'In Development']

const media = (slug, captions) => ({
  thumbnail: `/images/projects/${slug}/thumbnail.svg`,
  gallery: captions.map((caption, i) => ({ src: `/images/projects/${slug}/screen-${i + 1}.svg`, caption })),
})

export const projects = [
  {
    id: 1,
    slug: 'helamart',
    name: 'HelaMart',
    tagline: 'Online Supermarket & E-commerce Platform',
    category: 'E-commerce',
    industry: 'Retail & Grocery',
    platforms: ['Web', 'Android', 'iOS'],
    year: 2026,
    completedAt: '2026-09',
    duration: '6 months',
    accent: '#16A34A',
    shortDescription: 'A modern online supermarket and household shopping platform with fast checkout and delivery tracking.',
    description:
      'HelaMart is a full-featured online supermarket that lets customers browse thousands of grocery and household products, build a basket in seconds and choose a convenient delivery slot. Behind the storefront, a powerful admin panel manages products, stock, orders, riders, payments and finance reporting in one place.',
    problem:
      'Shoppers wanted a reliable way to buy groceries online, while the business relied on phone orders, spreadsheets and manual stock counts that caused missed orders, out-of-stock surprises and slow reconciliation.',
    solution:
      'We built a responsive storefront and companion mobile app connected to a central back office. Real-time inventory, automated order workflows, delivery slot management and a finance dashboard replaced manual processes and gave management a live view of the business.',
    features: ['Product Management', 'Shopping Cart', 'Order Management', 'Payment Management', 'Finance Dashboard', 'Delivery Slot Booking'],
    keyFunctionalities: [
      { title: 'Smart catalogue', description: 'Categories, filters, search suggestions and promotions across thousands of products.' },
      { title: 'Fast checkout', description: 'Saved addresses, delivery slots and multiple payment options in a streamlined flow.' },
      { title: 'Order operations', description: 'Picking lists, rider assignment and live order status for customers and staff.' },
      { title: 'Finance & reporting', description: 'Daily sales, payment reconciliation and department-level performance reports.' },
    ],
    outcomes: ['Single platform for web and mobile orders', 'Real-time stock visibility across departments', 'Faster, more accurate order fulfilment'],
    technologies: ['Nuxt.js', 'Tailwind CSS', 'ASP.NET Core', 'MySQL', 'Flutter'],
    status: 'Live',
    featured: true,
    ...media('helamart', ['Order management dashboard', 'Sales and performance analytics', 'Customer mobile app']),
    demoUrl: '',
  },
  {
    id: 2,
    slug: 'wedding-directory',
    name: 'Wedding Directory',
    tagline: 'Wedding Service Provider Directory',
    category: 'Web Applications',
    industry: 'Events & Hospitality',
    platforms: ['Web', 'Android', 'iOS'],
    year: 2026,
    completedAt: '2026-05',
    duration: '4 months',
    accent: '#E11D48',
    shortDescription: 'A curated marketplace connecting couples with photographers, venues, decorators and other wedding vendors.',
    description:
      'Wedding Directory helps couples discover, compare and contact trusted wedding professionals in one place. Vendors manage rich profiles, packages and availability, while couples use planning tools such as saved vendors, checklists and budget tracking.',
    problem:
      'Couples spent weeks searching social media and word of mouth for reliable vendors, and small vendors struggled to reach new customers or manage inquiries professionally.',
    solution:
      'We created a searchable directory with verified vendor profiles, reviews, inquiry management and a vendor dashboard with performance insights, plus planning tools that keep couples coming back.',
    features: ['Vendor Profiles & Packages', 'Advanced Search & Filters', 'Reviews & Ratings', 'Inquiry Management', 'Planning Checklist', 'Vendor Analytics'],
    keyFunctionalities: [
      { title: 'Discovery & search', description: 'Filter by category, location, budget and date with instant results.' },
      { title: 'Vendor dashboard', description: 'Profile views, inquiries, bookings and reviews in one simple dashboard.' },
      { title: 'Verified listings', description: 'Admin approval workflow keeps listings accurate and trustworthy.' },
      { title: 'Planning tools', description: 'Saved vendors, checklists and budget tracking for couples.' },
    ],
    outcomes: ['Centralised, verified vendor marketplace', 'Structured inquiry handling for vendors', 'Engaging planning experience for couples'],
    technologies: ['Vue.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    status: 'Live',
    featured: true,
    ...media('wedding-directory', ['Vendor listing management', 'Vendor performance analytics', 'Couple planning mobile app']),
    demoUrl: '',
  },
  {
    id: 3,
    slug: 'hr-management-system',
    name: 'HR Management System',
    tagline: 'Enterprise Human Resource Management',
    category: 'Enterprise Solutions',
    industry: 'Human Resources',
    platforms: ['Web', 'Android'],
    year: 2025,
    completedAt: '2025-11',
    duration: '7 months',
    accent: '#4F46E5',
    shortDescription: 'An end-to-end HR platform for employee records, attendance, leave, payroll and performance.',
    description:
      'PeopleCore HR brings every people process into one secure system. HR teams manage employee records, attendance, leave and payroll, while employees use a self-service portal and mobile app to check in, apply for leave and download payslips.',
    problem:
      'HR data was scattered across spreadsheets and paper forms, making payroll error-prone, leave tracking inconsistent and reporting slow for a growing workforce.',
    solution:
      'We delivered a role-based HR platform with automated attendance, leave approval workflows, payroll processing and dashboards, plus an employee mobile app for daily self-service.',
    features: ['Employee Records', 'Attendance Tracking', 'Leave Management', 'Payroll Processing', 'Recruitment Pipeline', 'Performance Reviews'],
    keyFunctionalities: [
      { title: 'Employee self-service', description: 'Check-in, leave requests and payslips from web or mobile.' },
      { title: 'Approval workflows', description: 'Multi-level leave and expense approvals with notifications.' },
      { title: 'Payroll automation', description: 'Allowances, deductions and payslips generated from attendance data.' },
      { title: 'Workforce analytics', description: 'Headcount, attendance and turnover insights by department.' },
    ],
    outcomes: ['One source of truth for employee data', 'Fewer payroll errors and manual steps', 'Faster leave approvals'],
    technologies: ['ASP.NET Core', 'Vue.js', 'Microsoft SQL Server', 'Flutter'],
    status: 'Completed',
    featured: true,
    ...media('hr-management-system', ['Employee directory', 'Payroll and workforce reports', 'Employee self-service app']),
    demoUrl: '',
  },
  {
    id: 4,
    slug: 'erp-management-system',
    name: 'ERP Management System',
    tagline: 'Business Management Platform',
    category: 'Enterprise Solutions',
    industry: 'Manufacturing & Distribution',
    platforms: ['Web'],
    year: 2025,
    completedAt: '2025-07',
    duration: '10 months',
    accent: '#2563EB',
    shortDescription: 'A modular ERP covering sales, purchasing, inventory, manufacturing and accounting across branches.',
    description:
      'Unify ERP connects sales, purchasing, inventory, production and accounting in a single modular platform. Multi-branch support, approval workflows and real-time dashboards give leadership a complete view of operations.',
    problem:
      'Separate tools for each department meant duplicate data entry, delayed stock information and month-end reports that took days to prepare.',
    solution:
      'We designed a modular ERP with shared master data, automated document flows from quotation to invoice, warehouse management and live financial reporting across all branches.',
    features: ['Sales & Quotations', 'Purchase Orders', 'Inventory & Warehouses', 'Manufacturing', 'Accounting', 'Multi-branch Reporting'],
    keyFunctionalities: [
      { title: 'End-to-end document flow', description: 'Quotation → order → delivery → invoice with full traceability.' },
      { title: 'Inventory control', description: 'Multi-warehouse stock, transfers, reorder levels and batch tracking.' },
      { title: 'Approvals & audit', description: 'Configurable approval chains and complete audit logs.' },
      { title: 'Executive dashboards', description: 'Revenue, margin and stock value across every branch.' },
    ],
    outcomes: ['Unified data across departments', 'Faster month-end reporting', 'Better stock planning'],
    technologies: ['ASP.NET Core', 'Vue.js', 'Microsoft SQL Server', 'Docker'],
    status: 'Completed',
    featured: true,
    ...media('erp-management-system', ['Purchase order management', 'Sales and production reports', 'Mobile approvals app']),
    demoUrl: '',
  },
  {
    id: 5,
    slug: 'finance-management-portal',
    name: 'Finance Management Portal',
    tagline: 'Financial Operations Management',
    category: 'Management Systems',
    industry: 'Finance & Accounting',
    platforms: ['Web', 'iOS'],
    year: 2026,
    completedAt: '2026-03',
    duration: '5 months',
    accent: '#0D9488',
    shortDescription: 'A finance portal for invoicing, expenses, budgets and cash-flow reporting.',
    description:
      'LedgerOne gives finance teams a clear, real-time view of the organisation’s money. It manages invoices, expenses, budgets and tax summaries, with dashboards that turn transactions into actionable insights.',
    problem:
      'Finance teams relied on manual spreadsheets to track invoices and expenses, leading to overdue payments, budget overruns and limited visibility for management.',
    solution:
      'We built a secure portal with automated invoice reminders, expense approvals, budget tracking and interactive cash-flow reporting, accessible on desktop and mobile.',
    features: ['Invoice Management', 'Expense Tracking', 'Budget Planning', 'Cash-flow Reports', 'Tax Summaries', 'Payment Reminders'],
    keyFunctionalities: [
      { title: 'Receivables control', description: 'Track invoice status and send automated payment reminders.' },
      { title: 'Expense approvals', description: 'Submit, approve and categorise expenses with receipts.' },
      { title: 'Budget tracking', description: 'Compare actuals to budget by department in real time.' },
      { title: 'Financial insights', description: 'Profit, cash-flow and expense breakdown dashboards.' },
    ],
    outcomes: ['Clear visibility of receivables', 'Budget overruns detected early', 'Less manual reconciliation'],
    technologies: ['Nuxt.js', 'Tailwind CSS', 'ASP.NET Core', 'Microsoft SQL Server'],
    status: 'Live',
    featured: false,
    ...media('finance-management-portal', ['Invoice management', 'Income and expense analytics', 'Finance mobile companion']),
    demoUrl: '',
  },
  {
    id: 6,
    slug: 'ai-management-assistant',
    name: 'AI-Powered Management Assistant',
    tagline: 'Intelligent Business Assistant',
    category: 'AI & Automation',
    industry: 'Cross-industry',
    platforms: ['Web', 'Android', 'iOS'],
    year: 2026,
    completedAt: '2026-11',
    duration: '4 months',
    accent: '#7C3AED',
    shortDescription: 'A conversational assistant that answers business questions and automates routine tasks.',
    description:
      'Cortex AI lets managers ask questions in plain language, such as sales by region, low-stock forecasts or overdue invoices, and get instant answers with charts. It also runs automations like daily digests, smart alerts and draft purchase orders.',
    problem:
      'Managers waited on analysts for routine reports, and important signals such as stock-outs or overdue payments were often noticed too late.',
    solution:
      'We connected a conversational AI layer to the company’s operational data, with secure role-based access, explainable answers and configurable automations that surface insights proactively.',
    features: ['Natural-language Queries', 'Instant Charts & Summaries', 'Smart Alerts', 'Workflow Automation', 'Knowledge Base Search', 'Role-based Data Access'],
    keyFunctionalities: [
      { title: 'Ask anything', description: 'Plain-language questions answered from live business data.' },
      { title: 'Proactive insights', description: 'Alerts for stock-out risks, anomalies and overdue items.' },
      { title: 'Automations', description: 'Scheduled digests and event-driven workflows without code.' },
      { title: 'Secure by design', description: 'Answers respect each user’s permissions and data scope.' },
    ],
    outcomes: ['Self-service answers for managers', 'Earlier detection of operational risks', 'Routine reporting automated'],
    technologies: ['Python', 'Node.js', 'Vue.js', 'MongoDB', 'Docker'],
    status: 'Beta',
    featured: true,
    ...media('ai-management-assistant', ['Automation workflows', 'Assistant usage analytics', 'Mobile insights app']),
    demoUrl: '',
  },
  {
    id: 7,
    slug: 'learning-management-application',
    name: 'Learning Management Application',
    tagline: 'Education Management Platform',
    category: 'Management Systems',
    industry: 'Education & Training',
    platforms: ['Web', 'Android', 'iOS'],
    year: 2025,
    completedAt: '2025-09',
    duration: '6 months',
    accent: '#D97706',
    shortDescription: 'A learning platform with courses, live classes, quizzes, progress tracking and certificates.',
    description:
      'Learnly is a complete learning management platform for institutes and corporate training teams. Instructors publish courses and run live sessions, while learners follow structured paths, take quizzes and earn certificates on any device.',
    problem:
      'Course materials, attendance and assessments were spread across email, messaging apps and file shares, making it hard to track learner progress or scale programmes.',
    solution:
      'We built an LMS with structured courses, video lessons, live class scheduling, automated quizzes and progress analytics, plus mobile apps for learning on the go.',
    features: ['Course Builder', 'Video Lessons', 'Live Classes', 'Quizzes & Assignments', 'Progress Tracking', 'Certificates'],
    keyFunctionalities: [
      { title: 'Course authoring', description: 'Modules, lessons, resources and drip scheduling for instructors.' },
      { title: 'Engaging learning', description: 'Video lessons, quizzes, streaks and progress milestones.' },
      { title: 'Live sessions', description: 'Scheduled classes with reminders and attendance tracking.' },
      { title: 'Learning analytics', description: 'Completion, scores and engagement by course and cohort.' },
    ],
    outcomes: ['All learning content in one platform', 'Clear progress tracking for instructors', 'Higher learner engagement'],
    technologies: ['Nuxt.js', 'Node.js', 'MySQL', 'Flutter'],
    status: 'Completed',
    featured: false,
    ...media('learning-management-application', ['Course management', 'Enrolment and completion analytics', 'Learner mobile app']),
    demoUrl: '',
  },
  {
    id: 8,
    slug: 'digital-marketplace',
    name: 'Digital Marketplace',
    tagline: 'Online Product Marketplace',
    category: 'E-commerce',
    industry: 'Retail & Marketplaces',
    platforms: ['Web', 'Android'],
    year: 2026,
    completedAt: '2026-07',
    duration: '7 months',
    accent: '#EA580C',
    shortDescription: 'A multi-vendor marketplace for physical and digital products with seller payouts.',
    description:
      'Bazaario is a multi-vendor marketplace where independent sellers list physical goods and digital downloads. Buyers enjoy a smooth shopping experience, while the platform handles seller onboarding, commissions, payouts and dispute resolution.',
    problem:
      'Independent sellers lacked an affordable, trusted channel to reach buyers online, and the operator needed a way to manage hundreds of sellers without manual work.',
    solution:
      'We built a scalable marketplace with seller storefronts, verification, automated commission and payout calculations, digital product delivery and a powerful operator dashboard.',
    features: ['Multi-vendor Storefronts', 'Seller Verification', 'Digital Downloads', 'Commission & Payouts', 'Reviews & Ratings', 'Dispute Management'],
    keyFunctionalities: [
      { title: 'Seller centre', description: 'Product listings, orders, payouts and performance for each seller.' },
      { title: 'Marketplace operations', description: 'Onboarding, verification and category management for operators.' },
      { title: 'Secure transactions', description: 'Split payments, commission rules and payout schedules.' },
      { title: 'Digital delivery', description: 'Instant, secure download links for digital products.' },
    ],
    outcomes: ['Scalable seller onboarding', 'Automated commission handling', 'Unified buyer experience'],
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    status: 'Live',
    featured: false,
    ...media('digital-marketplace', ['Seller management', 'Marketplace performance reports', 'Buyer mobile app']),
    demoUrl: '',
  },
  {
    id: 9,
    slug: 'medicare-connect',
    name: 'MediCare Connect',
    tagline: 'Patient Appointment & Clinic App',
    category: 'Mobile Applications',
    industry: 'Healthcare',
    platforms: ['Android', 'iOS', 'Web'],
    year: 2026,
    completedAt: '2026-10',
    duration: '5 months',
    accent: '#0891B2',
    shortDescription: 'A patient mobile app for booking appointments, viewing records and ordering prescriptions.',
    description:
      'MediCare Connect makes healthcare more convenient. Patients find doctors, book appointments, receive reminders and access lab results from their phone, while clinics manage schedules and patient flow through a web dashboard.',
    problem:
      'Long phone queues and walk-in waiting times frustrated patients, and clinics struggled to balance doctor schedules and reduce no-shows.',
    solution:
      'We delivered a cross-platform patient app with real-time slot booking and reminders, connected to a clinic dashboard for scheduling, patient records and reporting.',
    features: ['Doctor Search', 'Appointment Booking', 'Reminders & Notifications', 'Lab Results', 'Prescription Refills', 'Clinic Dashboard'],
    keyFunctionalities: [
      { title: 'Real-time booking', description: 'Available slots by doctor, speciality and location.' },
      { title: 'Smart reminders', description: 'Automated notifications that reduce missed appointments.' },
      { title: 'Health records', description: 'Lab results and prescriptions available securely in-app.' },
      { title: 'Clinic operations', description: 'Schedules, queues and department reports for staff.' },
    ],
    outcomes: ['Convenient self-service booking', 'Fewer missed appointments', 'Better visibility of clinic capacity'],
    technologies: ['Flutter', 'ASP.NET Core', 'Microsoft SQL Server'],
    status: 'In Development',
    featured: false,
    ...media('medicare-connect', ['Clinic dashboard', 'Appointment schedule', 'Clinic performance reports']),
    demoUrl: '',
  },
  {
    id: 10,
    slug: 'fleettrack-logistics',
    name: 'FleetTrack',
    tagline: 'Logistics & Delivery Tracking App',
    category: 'Mobile Applications',
    industry: 'Logistics & Transport',
    platforms: ['Android', 'iOS', 'Web'],
    year: 2025,
    completedAt: '2025-12',
    duration: '6 months',
    accent: '#0284C7',
    shortDescription: 'A driver app and control centre for route planning, live tracking and proof of delivery.',
    description:
      'FleetTrack gives logistics companies real-time control over their fleet. Drivers follow optimised routes and capture proof of delivery in the mobile app, while dispatchers monitor vehicles, deliveries and performance from a live control centre.',
    problem:
      'Dispatchers relied on phone calls to locate drivers, customers had no delivery visibility, and paper delivery notes delayed billing.',
    solution:
      'We built a driver mobile app with route guidance, barcode scanning and digital proof of delivery, connected to a web control centre with live tracking, route planning and performance reports.',
    features: ['Live Vehicle Tracking', 'Route Planning', 'Proof of Delivery', 'Barcode Scanning', 'Driver Management', 'Delivery Reports'],
    keyFunctionalities: [
      { title: 'Driver app', description: 'Daily routes, navigation, scanning and signature capture.' },
      { title: 'Live control centre', description: 'Vehicle positions, delivery status and alerts on one screen.' },
      { title: 'Route optimisation', description: 'Plan multi-stop routes to save time and fuel.' },
      { title: 'Performance reporting', description: 'On-time rates, fuel usage and driver performance.' },
    ],
    outcomes: ['Real-time fleet visibility', 'Paperless proof of delivery', 'Faster billing cycles'],
    technologies: ['Flutter', 'Node.js', 'MongoDB', 'Docker'],
    status: 'Completed',
    featured: false,
    ...media('fleettrack-logistics', ['Fleet control centre', 'Active deliveries', 'Fleet performance reports']),
    demoUrl: '',
  },
]

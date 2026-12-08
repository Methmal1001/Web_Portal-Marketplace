/**
 * Software development services.
 * `slug` is used for anchors on the Services page (/services#<slug>).
 */
export const services = [
  {
    slug: 'web-application-development',
    icon: 'Globe',
    title: 'Web Application Development',
    shortDescription: 'Fast, secure and scalable web platforms built with modern frameworks.',
    description:
      'From customer portals to complex SaaS platforms, we build web applications that load quickly, work on every device and are easy to extend as your business grows.',
    capabilities: ['Custom web portals & SaaS platforms', 'Progressive web apps (PWA)', 'Admin panels & dashboards', 'Performance & SEO optimisation'],
    technologies: ['Nuxt.js', 'Vue.js', 'React', 'Next.js', 'Tailwind CSS', 'Node.js'],
    benefits: ['Reach customers on any device', 'Lower maintenance with clean architecture', 'Search-engine friendly by design'],
  },
  {
    slug: 'mobile-application-development',
    icon: 'Smartphone',
    title: 'Mobile Application Development',
    shortDescription: 'Cross-platform iOS and Android apps with a native look and feel.',
    description:
      'We design and develop mobile apps that customers love to use and teams rely on in the field, using a single codebase to reach both iOS and Android.',
    capabilities: ['Cross-platform iOS & Android apps', 'Offline-first data sync', 'Push notifications & deep links', 'App store publishing support'],
    technologies: ['Flutter', 'Firebase', 'REST APIs', 'Node.js'],
    benefits: ['One codebase for two platforms', 'Faster time to market', 'Consistent brand experience'],
  },
  {
    slug: 'enterprise-software-solutions',
    icon: 'Building',
    title: 'Enterprise Software Solutions',
    shortDescription: 'Robust systems that streamline operations across departments.',
    description:
      'We build enterprise-grade platforms such as ERP, HR and finance systems with role-based access, audit trails and integrations that fit the way your organisation works.',
    capabilities: ['ERP & multi-branch operations', 'Role-based access & audit logs', 'Workflow & approval automation', 'Legacy system modernisation'],
    technologies: ['ASP.NET Core', 'Microsoft SQL Server', 'Vue.js', 'Docker'],
    benefits: ['Single source of truth for your data', 'Fewer manual processes', 'Built for security and compliance'],
  },
  {
    slug: 'ecommerce-applications',
    icon: 'ShoppingCart',
    title: 'E-commerce Applications',
    shortDescription: 'Online stores and marketplaces designed to convert and scale.',
    description:
      'Complete e-commerce experiences, from product catalogues and checkout to inventory, delivery tracking and finance dashboards, tailored to your business model.',
    capabilities: ['Online stores & multi-vendor marketplaces', 'Cart, checkout & payment integration', 'Inventory & order management', 'Promotions, coupons & loyalty'],
    technologies: ['Nuxt.js', 'ASP.NET Core', 'MySQL', 'Tailwind CSS'],
    benefits: ['Smooth checkout that lifts conversion', 'Real-time stock and order visibility', 'Ready to grow with your catalogue'],
  },
  {
    slug: 'custom-management-systems',
    icon: 'LayoutDashboard',
    title: 'Custom Management Systems',
    shortDescription: 'Tailored systems for inventory, bookings, staff, students and more.',
    description:
      'When off-the-shelf software does not fit, we build management systems around your exact processes, with reporting that gives you clear, timely insight.',
    capabilities: ['Inventory, booking & scheduling systems', 'Customer & member management', 'Custom reports & data exports', 'Multi-user roles & permissions'],
    technologies: ['Vue.js', 'Node.js', 'MySQL', 'MongoDB'],
    benefits: ['Software that matches your workflow', 'Better decisions with live reporting', 'No unnecessary licence costs'],
  },
  {
    slug: 'ai-powered-applications',
    icon: 'BrainCircuit',
    title: 'AI-Powered Applications',
    shortDescription: 'Intelligent assistants, automation and insights from your data.',
    description:
      'We integrate AI where it delivers measurable value: conversational assistants, document processing, forecasting and automated workflows connected to your business data.',
    capabilities: ['Conversational business assistants', 'Document & data extraction', 'Forecasting & smart alerts', 'Workflow automation'],
    technologies: ['Python', 'Node.js', 'Vector search', 'REST APIs'],
    benefits: ['Automate repetitive work', 'Faster answers from your data', 'Proactive, data-driven decisions'],
  },
  {
    slug: 'ui-ux-design',
    icon: 'Palette',
    title: 'UI/UX Design',
    shortDescription: 'Research-led interfaces that are clear, consistent and delightful.',
    description:
      'Our design process covers user research, information architecture, wireframes, high-fidelity interfaces and reusable design systems that keep products consistent.',
    capabilities: ['User research & journey mapping', 'Wireframes & interactive prototypes', 'High-fidelity UI design', 'Design systems & component libraries'],
    technologies: ['Figma', 'Design tokens', 'Tailwind CSS', 'Accessibility (WCAG)'],
    benefits: ['Higher user adoption', 'Fewer support requests', 'Faster development with clear specs'],
  },
  {
    slug: 'api-development-and-integration',
    icon: 'Plug',
    title: 'API Development & Integration',
    shortDescription: 'Secure APIs that connect your systems, partners and services.',
    description:
      'We design well-documented APIs and connect your software to payment gateways, accounting tools, messaging services and other third-party platforms.',
    capabilities: ['REST API design & documentation', 'Payment & SMS gateway integration', 'Third-party & legacy system integration', 'Authentication & rate limiting'],
    technologies: ['ASP.NET Core', 'Node.js', 'Python', 'Postman'],
    benefits: ['Systems that share data automatically', 'Reliable, versioned interfaces', 'Easier future integrations'],
  },
]

/** Options for the contact form's "Project type" field. */
export const projectTypes = [
  'Web Application',
  'Mobile Application',
  'Enterprise Software',
  'E-commerce Platform',
  'Management System',
  'AI-Powered Application',
  'UI/UX Design',
  'API Development & Integration',
  'Other',
]

/** Options for the contact form's "Estimated budget" field. Replace with your own ranges/currency. */
export const budgetRanges = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $40,000', '$40,000 – $100,000', '$100,000+', 'Not sure yet']

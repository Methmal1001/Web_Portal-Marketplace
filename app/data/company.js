/**
 * Company information.
 *
 * PLACEHOLDER CONTENT: replace the name, contact details, social links and copy
 * below with your real company information. Nothing here is presented as a
 * verified certification, partnership or client endorsement.
 */

export const company = {
  name: 'Novacode Studio',
  shortName: 'Novacode',
  tagline: 'Software engineered for growth',
  description:
    'We design and build web platforms, mobile apps and enterprise systems that help businesses work smarter, serve customers better and scale with confidence.',
  email: 'hello@yourcompany.com',
  phone: '+94 77 000 0000',
  phoneHref: '+94770000000',
  location: '123 Innovation Avenue, Tech City',
  workingHours: 'Monday – Friday, 9:00 AM – 6:00 PM',
  responseTime: 'We usually reply within one business day.',
  // Placeholder links: point these to your own profiles.
  socials: [
    { name: 'GitHub', icon: 'github', url: 'https://github.com/' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/' },
    { name: 'X', icon: 'x', url: 'https://x.com/' },
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/' },
  ],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const whyChooseUs = [
  {
    icon: 'Cpu',
    title: 'Modern Technology',
    description: 'We build on proven, actively maintained frameworks so your product stays fast, secure and easy to evolve.',
  },
  {
    icon: 'TrendingUp',
    title: 'Scalable Solutions',
    description: 'Clean architecture and modular code that grows with your users, data and business processes.',
  },
  {
    icon: 'MousePointerClick',
    title: 'User-Centered Design',
    description: 'Interfaces shaped around real workflows, so teams adopt the software quickly and customers enjoy using it.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Secure Development',
    description: 'Role-based access, input validation and secure coding practices are part of every build, not an afterthought.',
  },
  {
    icon: 'LifeBuoy',
    title: 'Reliable Support',
    description: 'Clear communication during the project and dependable maintenance after launch.',
  },
  {
    icon: 'Target',
    title: 'Business-Focused Solutions',
    description: 'Every feature is tied to a business outcome: saving time, reducing errors or growing revenue.',
  },
]

export const about = {
  intro: {
    eyebrow: 'About us',
    title: 'A software studio built around your business goals',
    paragraphs: [
      'Novacode Studio is a software development team that turns business ideas and operational challenges into reliable digital products. We work with growing companies and established organisations to design, build and support web applications, mobile apps and enterprise systems.',
      'Our work spans e-commerce platforms, management systems, finance portals, learning platforms and AI-powered tools. Each project combines thoughtful design, solid engineering and a clear understanding of how the software will be used every day.',
    ],
    highlights: [
      'End-to-end delivery, from discovery to launch and support',
      'One team for design, frontend, backend and mobile',
      'Transparent progress with regular demos',
    ],
  },
  vision: {
    title: 'Our Vision',
    text: 'To be a trusted technology partner for businesses that want software which genuinely improves the way they work and serve their customers.',
  },
  mission: {
    title: 'Our Mission',
    text: 'To deliver secure, scalable and beautifully designed digital products through honest collaboration, modern engineering and long-term support.',
  },
  philosophy: {
    title: 'Our development philosophy',
    text: 'Great software is simple to use, dependable under pressure and easy to change. We keep the scope focused, release in small increments and validate every step with the people who will use the product.',
    principles: [
      { title: 'Clarity before code', text: 'We define the problem, users and success measures before writing a single line.' },
      { title: 'Build in small steps', text: 'Short iterations and frequent demos keep the project aligned with your goals.' },
      { title: 'Quality is a feature', text: 'Code reviews, testing and performance checks are part of the everyday workflow.' },
      { title: 'Designed to evolve', text: 'Modular architecture means new features can be added without starting over.' },
    ],
  },
  values: [
    { icon: 'Handshake', title: 'Integrity', text: 'Honest estimates, transparent communication and no hidden surprises.' },
    { icon: 'Lightbulb', title: 'Innovation', text: 'We look for practical ways to use new technology where it adds real value.' },
    { icon: 'Users', title: 'Collaboration', text: 'We work as an extension of your team and value your domain knowledge.' },
    { icon: 'Gem', title: 'Craftsmanship', text: 'We care about the details, from clean code to polished interactions.' },
    { icon: 'Rocket', title: 'Ownership', text: 'We take responsibility for outcomes, not just for completing tasks.' },
    { icon: 'HeartHandshake', title: 'Long-term partnership', text: 'We support and improve products well beyond the launch date.' },
  ],
  expertise: [
    { icon: 'Monitor', title: 'Frontend engineering', items: ['Nuxt.js & Vue.js', 'React & Next.js', 'Tailwind CSS', 'Responsive & accessible UI'] },
    { icon: 'Server', title: 'Backend & APIs', items: ['ASP.NET Core', 'Node.js', 'Python', 'REST & secure integrations'] },
    { icon: 'Smartphone', title: 'Mobile development', items: ['Flutter', 'Cross-platform apps', 'Offline-first features', 'Push notifications'] },
    { icon: 'Database', title: 'Data & infrastructure', items: ['MySQL & SQL Server', 'MongoDB', 'Docker', 'CI/CD with GitHub'] },
  ],
  approach: [
    { step: '01', icon: 'Search', title: 'Discover', text: 'We learn about your business, users and goals, then define scope, priorities and success criteria.' },
    { step: '02', icon: 'PenTool', title: 'Design', text: 'Wireframes, user flows and high-fidelity interfaces are validated with you before development.' },
    { step: '03', icon: 'CodeXml', title: 'Develop', text: 'Features are built in short sprints with regular demos, so you see progress every step of the way.' },
    { step: '04', icon: 'BadgeCheck', title: 'Test', text: 'Functional, usability and performance testing ensures the product is stable and ready for real users.' },
    { step: '05', icon: 'Rocket', title: 'Launch', text: 'We handle deployment, data migration and onboarding for a smooth go-live.' },
    { step: '06', icon: 'LifeBuoy', title: 'Support & grow', text: 'Ongoing maintenance, monitoring and new features as your business evolves.' },
  ],
  reasons: [
    'A single team covering UX, frontend, backend and mobile',
    'Proven experience across e-commerce, ERP, HR, finance and education',
    'Clear proposals with defined scope, milestones and deliverables',
    'Source code and documentation handed over to you',
    'Architecture ready for future integrations and growth',
    'Flexible engagement: fixed scope, dedicated team or ongoing support',
  ],
}

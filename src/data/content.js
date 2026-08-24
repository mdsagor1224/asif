// ============================================================
// CENTRALIZED SITE CONTENT
// Edit everything here — personal info, projects, testimonials,
// social links — nothing else in the codebase needs to change.
// ============================================================

export const profile = {
  name: 'Md Asif',
  role: 'UI/UX Designer',
  experience: '3+ Years Experience',
  email: 'asif.fleexstudio@gmail.com',
  whatsapp: '01747564600',
  whatsappHref: 'https://wa.me/8801747564600',
  location: 'Bangladesh',
  // Replace with your own portrait: src/assets/images/portrait.jpg
  portrait: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=900&auto=format&fit=crop',
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const socials = [
  { name: 'Facebook', icon: 'facebook', href: 'https://facebook.com/mdasif' },
  { name: 'Dribbble', icon: 'dribbble', href: 'https://dribbble.com/mdasif' },
  { name: 'Twitter / X', icon: 'twitter', href: 'https://x.com/mdasif' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/mdasif' },
  { name: 'Behance', icon: 'behance', href: 'https://behance.net/mdasif' },
  { name: 'GitHub', icon: 'github', href: 'https://github.com/mdasif' },
];

export const heroFloatingCards = [
  { label: 'UI/UX Design', icon: 'layout-template' },
  { label: 'Product Design', icon: 'box' },
  { label: 'Web Design', icon: 'monitor' },
  { label: 'Figma Expert', icon: 'figma' },
];

export const stats = [
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 30, suffix: '+', label: 'Happy Clients' },
  { value: 10, suffix: '+', label: 'Countries Served' },
];

export const aboutSkills = [
  'User Research',
  'Wireframing',
  'Prototyping',
  'Visual Design',
  'Design Systems',
  'Usability Testing',
];

export const services = [
  {
    icon: 'layers',
    title: 'UI/UX Design',
    desc: 'Intuitive interfaces designed around real user needs, not assumptions.',
  },
  {
    icon: 'monitor',
    title: 'Web Design',
    desc: 'Modern, responsive and conversion-focused websites built to perform.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile App Design',
    desc: 'Clean, native-feeling mobile experiences for iOS and Android products.',
  },
  {
    icon: 'box',
    title: 'Product Design',
    desc: 'End-to-end product experiences — from first sketch to shipped feature.',
  },
  {
    icon: 'component',
    title: 'Design Systems',
    desc: 'Scalable, consistent UI systems that keep growing products coherent.',
  },
  {
    icon: 'search-check',
    title: 'UX Audit',
    desc: 'Identify usability friction and turn it into a clear improvement plan.',
  },
];

export const portfolioProjects = [
  {
    id: 'fintech-app',
    category: 'Mobile App',
    title: 'Fintech Mobile App',
    desc: 'A redesigned banking experience focused on clarity and trust.',
    image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?q=80&w=1200&auto=format&fit=crop',
    size: 'lg',
  },
  {
    id: 'saas-dashboard',
    category: 'SaaS',
    title: 'SaaS Dashboard',
    desc: 'Data-dense analytics made scannable for busy operators.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    size: 'sm',
  },
  {
    id: 'ecommerce-site',
    category: 'Web Design',
    title: 'E-commerce Website',
    desc: 'A storefront built to move browsers into confident buyers.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    size: 'sm',
  },
  {
    id: 'healthcare-app',
    category: 'Mobile App',
    title: 'Healthcare App',
    desc: 'Calm, accessible patient scheduling for every age group.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    size: 'sm',
  },
  {
    id: 'travel-platform',
    category: 'Web Design',
    title: 'Travel Booking Platform',
    desc: 'Visual-first discovery that turns wanderlust into bookings.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop',
    size: 'sm',
  },
  {
    id: 'ai-productivity',
    category: 'Product Design',
    title: 'AI Productivity Platform',
    desc: 'An AI workspace that stays out of the way until it matters.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
    size: 'lg',
  },
];

export const caseStudy = {
  tag: 'Featured Case Study',
  title: 'Fintech App — Product Redesign',
  problem: 'Users abandoned onboarding before linking their first account, and support tickets about "where is my money" were the #1 contact reason.',
  solution: 'Rebuilt the information architecture around three clear jobs — check, move, and understand money — with a redesigned onboarding flow and a real-time transaction timeline.',
  result: 'Shipped in three phases with weekly usability testing, cutting time-to-first-transaction from six minutes to under two.',
  metrics: [
    { value: '+42%', label: 'User Engagement' },
    { value: '+28%', label: 'Conversion Rate' },
    { value: '-35%', label: 'Drop-off Rate' },
  ],
  image: 'https://images.unsplash.com/photo-1607944024060-0450380ddd33?q=80&w=1400&auto=format&fit=crop',
};

export const process = [
  { step: '01', title: 'Discover', desc: 'Understand the business, the users and the real problem worth solving.' },
  { step: '02', title: 'Research', desc: 'Talk to users, study competitors, and gather the evidence that guides decisions.' },
  { step: '03', title: 'Define', desc: 'Translate research into clear goals, user flows and success metrics.' },
  { step: '04', title: 'Wireframe', desc: 'Structure the experience in low-fidelity before any visual polish.' },
  { step: '05', title: 'Design', desc: 'Apply visual language, typography and a cohesive UI system.' },
  { step: '06', title: 'Prototype', desc: 'Build interactive flows that feel like the real product.' },
  { step: '07', title: 'Test', desc: 'Validate with real users and refine based on what actually happens.' },
  { step: '08', title: 'Launch', desc: 'Ship, measure, and hand off a system the team can keep building on.' },
];

export const tools = [
  { name: 'Figma', icon: 'figma' },
  { name: 'Adobe XD', icon: 'pen-tool' },
  { name: 'Photoshop', icon: 'image' },
  { name: 'Illustrator', icon: 'pen-line' },
  { name: 'FigJam', icon: 'palette' },
  { name: 'Notion', icon: 'notebook' },
  { name: 'Miro', icon: 'layout-grid' },
  { name: 'Webflow', icon: 'globe' },
];

export const testimonials = [
  {
    quote: 'Md Asif transformed our product interface into something our users actually enjoy using. His attention to detail was exceptional.',
    name: 'Sarah Mitchell',
    position: 'Head of Product',
    company: 'Northbeam Analytics, USA',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
  },
  {
    quote: 'We handed Asif a messy, dated app and got back a design system our whole team still uses. Communication was fast and genuinely collaborative.',
    name: 'James Whitfield',
    position: 'Founder',
    company: 'Loop Health, United Kingdom',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  },
  {
    quote: 'The redesign directly moved our conversion numbers, not just our screenshots. Asif thinks like a product person first, designer second.',
    name: 'Olivia Bennett',
    position: 'CEO',
    company: 'Wayfarer Travel, Canada',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
  },
];

export const projectTypes = [
  'UI/UX Design',
  'Web Design',
  'Mobile App Design',
  'Design System',
  'UX Audit',
  'Other',
];

export const budgetRanges = [
  '$1,000 – $3,000',
  '$3,000 – $7,000',
  '$7,000 – $15,000',
  '$15,000+',
  'Not sure yet',
];

// EDIT THIS FILE: all your content lives here.
export const site = {
  name: 'Modou Lamin',
  first: 'Modou',
  last: 'Lamin',
  initials: 'ML',
  role: 'Frontend Developer',
  company: 'TriForge',
  location: 'The Gambia',
  email: 'modoulaminscisay@gmail.com',
  cvUrl: '/cv.pdf',           // put your CV in /public/cv.pdf
  tagline: 'Building Better Software',
  intro:
    "I'm a frontend developer in The Gambia, building responsive, user-friendly web experiences for local businesses.",
  about: [
    "Hi, I’m Modou Lamin Ceesay, a frontend developer driven by a passion for transforming creative designs into functional, responsive, and user-friendly web applications. My coding journey began at Jasseh Code Camp, and I’m grateful for the guidance and support that helped me get to where I am today. With hands-on experience in HTML, CSS, JavaScript, and Tailwind, I focus on writing clean, efficient code and building smooth user experiences that make an impact.",
    "I’m always exploring new frameworks, libraries, and best practices to stay ahead in the fast-moving tech world. My approach combines strong problem-solving skills, attention to detail, and a love for creating intuitive digital solutions that people enjoy using.",
    "Outside of coding, I enjoy discovering new tech ideas, learning modern development trends, and vibing with music 🎶—which helps fuel my creativity and keeps me inspired to push boundaries in my work.",
  ],
  aboutPreview: "Hi, I’m Modou Lamin Ceesay, a frontend developer whose coding journey began at Jasseh Code Camp. I build responsive, user-friendly web applications.",
  aboutTeam: "I’m also part of TRIFORGE, a team focused on building modern, scalable web solutions. Our official platform, triforge.pro, highlights the products and systems we create. Feel free to check it out if you’re looking to bring an idea to life.",
  stats: [
    { value: '3+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Completed' },
    { value: '6+', label: 'Happy Clients' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Modou-Lamin-Ceesay-1', icon: 'gh' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/modou-lamin-ceesay-b8b810321/', icon: 'in' },
    { label: 'Instagram', href: 'https://www.instagram.com/tee.w1zzy99/', icon: 'ig' },
    { label: 'Facebook', href: 'https://www.facebook.com/lily.champion.58', icon: 'fb' },
  ],
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export const skills = [
  { name: 'HTML', sub: 'Markup', logo: 'html5/html5-original.svg' },
  { name: 'CSS', sub: 'Styling', logo: 'css3/css3-original.svg' },
  { name: 'MySQL', sub: 'Database', logo: 'mysql/mysql-original.svg' },
  { name: 'JavaScript', sub: 'Programming Language', logo: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', sub: 'Programming Language', logo: 'typescript/typescript-original.svg' },
  { name: 'React', sub: 'Frontend Library', logo: 'react/react-original.svg' },
  { name: 'Tailwind CSS', sub: 'CSS Framework', logo: 'tailwindcss/tailwindcss-original.svg' },
  { name: 'Python', sub: 'Programming Language', logo: 'python/python-original.svg' },
  { name: 'Figma', sub: 'Design Tool', logo: 'figma/figma-original.svg' },
  { name: 'Flutter', sub: 'Mobile Framework', logo: 'flutter/flutter-original.svg' },
  { name: 'Next.js', sub: 'React Framework', logo: 'nextjs/nextjs-original.svg' },
  { name: 'Node.js', sub: 'JavaScript Runtime', logo: 'nodejs/nodejs-original.svg' },
]

export const projects = [
  { title: 'Saitaf Travels & Tours', type: 'Travel & Tours Website | Jasseh Code Camp Internship Team Project', desc: 'A team project I worked on during my internship with Jasseh Code Camp. I handled the user interface, working with a Node.js backend, Tailwind CSS and a content management system.', tags: ['Node.js', 'Tailwind CSS', 'CMS', 'UI/UX'], tone: 'from-sky-900 to-blue-950', image: '/images/saitaf-travels.png', url: 'https://saitaftravels.com' },
  { title: 'Xandz Beauty', type: 'Beauty E-commerce | Personal Project', desc: 'A lip gloss and lip care shopping app that I designed and built independently with React, Node.js and Tailwind CSS.', tags: ['React', 'Node.js', 'Tailwind CSS'], tone: 'from-pink-600 to-fuchsia-900', image: '/images/xandz-beauty.png', url: 'https://xandz-beauty.vercel.app' },
  { title: 'BuildMart Pro', type: 'Building Materials Dashboard | Personal Project', desc: 'A personal dashboard for building-material businesses to track sales, inventory, customer balances and product performance.', tags: ['React', 'Vite'], tone: 'from-brand to-red-900', image: '/images/buildmart-dashboard.png' },
  { title: 'Espace Motors', type: 'Car Dealership Website | TriForge Group Project', desc: 'A car dealership website built as a TriForge group project with React and Tailwind CSS.', tags: ['React', 'Tailwind CSS'], tone: 'from-sky-700 to-slate-900', image: '/images/espace-motors.png' },
  { title: 'TriForge Official Website', type: 'Official Website | Group Project', desc: 'The official TriForge website, built as a group project. I handled UI/UX, working with React, Tailwind CSS and Node.js.', tags: ['React', 'Tailwind CSS', 'Node.js', 'UI/UX'], tone: 'from-slate-950 to-cyan-900', image: '/images/triforge-site.png', url: 'https://triforge.pro' },
  { title: 'Sefyna Mart POS', type: 'Point of Sale | TriForge Group Project', desc: 'A retail point-of-sale system built with the TriForge team. I handled UI/UX, with React and Tailwind CSS on the frontend and APIs and Firebase supporting the backend.', tags: ['React', 'Tailwind CSS', 'API', 'Firebase', 'UI/UX'], tone: 'from-slate-950 to-blue-900', image: '/images/sefyna-pos.png' },
  { title: 'The 19th', type: 'Restaurant Ordering Web App | Personal Project', desc: 'A mobile ordering app I built for Fajara Club Restaurant. Diners enter their name and table, order from the menu on their phones, and follow order progress as staff sends it to the kitchen.', tags: ['React', 'Node.js', 'Tailwind CSS'], tone: 'from-emerald-950 to-amber-900', image: '/images/the-19th-ordering.png' },
  { title: 'Wave Wallet Dashboard UI', type: 'Wave-Inspired Mobile Wallet Design | Figma Concept', desc: 'My first Figma design, created independently and inspired by Wave: a mobile wallet dashboard concept with QR payments, airtime and bill shortcuts, and recent transactions.', tags: ['Figma', 'UI/UX', 'Mobile UI'], tone: 'from-violet-800 to-indigo-950', image: '/images/figma-mobile-wallet.png', imageFit: 'contain' },
]
export const services = [
  { title: 'Web Applications', desc: 'Fast, responsive apps built with React and Tailwind.', icon: 'Layout' },
  { title: 'POS & Inventory', desc: 'Sales, stock and receipts that work even with poor internet.', icon: 'ShoppingCart' },
  { title: 'Dashboards', desc: 'Clear reports and analytics for owners and managers.', icon: 'BarChart3' },
  { title: 'Business Websites', desc: 'Modern websites that turn visitors into customers.', icon: 'Globe' },
]

export const posts = [
  {
    slug: 'offline-first-small-shops',
    title: 'Why offline-first matters for small shops',
    date: 'Nov 2026',
    read: '1 min',
    excerpt: 'A weak signal should not be able to erase a sale. Here is how thoughtful offline design keeps a shop moving.',
    intro: 'In a busy shop, the customer is standing at the counter now. If the internet slows down, the sale should not have to wait for a loading spinner.',
    sections: [
      { heading: 'Keep the essential work close', text: 'A useful offline-first app keeps the information needed for the next sale on the device: products, prices and the current basket. Staff can record a sale, issue a receipt and keep serving customers, even when the connection drops.' },
      { heading: 'Make the connection status clear', text: 'People should know whether a sale is saved on the device, synced to the server or still waiting. Clear status messages build trust and help staff know when it is safe to move on.' },
      { heading: 'Sync carefully when the signal returns', text: 'Coming back online is only half the job. The app needs to send queued changes safely, avoid duplicates and show any problem that needs attention. Good offline design plans for that moment from the start.' },
    ],
    takeaway: 'For small businesses, reliability is part of the user experience. The best app keeps the important work moving, with or without a strong signal.',
  },
  {
    slug: 'custom-build-to-saas',
    title: 'From custom build to SaaS: lessons so far',
    date: 'Oct 2026',
    read: '1 min',
    excerpt: 'A solution built for one shop can inspire something bigger. The trick is learning what should stay flexible.',
    intro: 'A custom app begins with one clear problem and one business in mind. A SaaS product has to solve that problem for many businesses without making every shop feel like the same shop.',
    sections: [
      { heading: 'Start with the shared workflow', text: 'Talk to the people who use the process every day. Find the steps that repeat, the information they need and the places where mistakes happen. Those common needs are a stronger product foundation than a long list of guesses.' },
      { heading: 'Keep real differences configurable', text: 'Shops can sell different products, use different receipt details and organize their work in different ways. Settings should handle those differences where possible, while the main flow stays simple.' },
      { heading: 'Grow in small, useful steps', text: 'It is tempting to build every feature at once. A better path is to ship the core workflow, watch how people use it and improve the rough spots. That keeps the product grounded in real work.' },
    ],
    takeaway: 'Moving from a custom build to SaaS is a shift in listening: build a reliable shared core, then leave room for each business to make it their own.',
  },
  {
    slug: 'react-tailwind-project-setup',
    title: 'My React + Tailwind project setup',
    date: 'Sep 2026',
    read: '1 min',
    excerpt: 'A clean project setup is not about fancy folders. It is about making the next change easier than the last.',
    intro: 'A project can feel organized on day one and become confusing after a few new pages. I try to set things up so the next feature has an obvious place to go.',
    sections: [
      { heading: 'Give each file one clear job', text: 'I keep page components, reusable interface pieces and site content in separate places. A page can then focus on how its pieces fit together, while a shared component handles repeated patterns such as buttons, cards or section headings.' },
      { heading: 'Keep content easy to update', text: 'Names, links, project details and other repeated content are easier to maintain when they live together as data. It also makes consistency simpler: update the source once instead of hunting through several pages.' },
      { heading: 'Use a small set of design choices', text: 'Tailwind makes it quick to style a component, but repeating arbitrary values can make a site feel uneven. Reuse a steady set of colors, spacing, type sizes and responsive patterns so each page feels like part of the same experience.' },
    ],
    takeaway: 'A good setup should help you move quickly without hiding how the site works. Keep it simple, reuse what repeats and let the project grow when it needs to.',
  },
]

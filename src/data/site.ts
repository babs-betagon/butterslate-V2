// Google Search Console HTML-tag verification code (the content="..." value). Leave empty until Google gives one.
export const googleSiteVerification = '';

export const contact = {
  email: 'hello@butterslate.com',
  supportEmail: 'support@butterslate.com',
  phone: '+91 90402 20342',
  phoneHref: 'tel:+919040220342',
  whatsapp: 'https://wa.me/919040220342',
  calendly: 'https://calendly.com/hello-butterslate/30min',
  location: 'Bengaluru, India',
  hours: ['Monday to Friday, 9 am to 6 pm IST', 'Saturday, 10 am to 4 pm IST'],
  // Google Apps Script web app that writes form submissions to the "Butterslate Website Leads" sheet.
  // See google-apps-script/Code.gs.
  formEndpoint: 'APPS_SCRIPT_URL',
  // Temporary fallback, used only until formEndpoint holds the Apps Script URL.
  fallbackForm: 'https://formspree.io/f/xldbjodk',
  fallbackKpiForm: 'https://formspree.io/f/xblgwrpb',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/company/butterslate' },
    { label: 'Instagram', href: 'https://instagram.com/butterslate' },
    { label: 'X (Twitter)', href: 'https://twitter.com/butterslate' },
  ],
};

export type Service = {
  slug: string;
  pillar: string;
  name: string;
  headline: string;
  summary: string;
  intro: string;
  includes: { title: string; text: string }[];
  outcomes: string[];
  goodFor: string[];
};

export const pillars = [
  {
    id: 'systems',
    name: 'Business systems',
    text: 'ERP, CRM and custom software that runs your sites, stores, stock, people and money from one place.',
  },
  {
    id: 'digital',
    name: 'Websites & apps',
    text: 'Websites, web apps and mobile apps that win customers and give them a reason to come back.',
  },
  {
    id: 'automation',
    name: 'Automation & AI',
    text: 'Workflows, WhatsApp, AI assistants and cloud setups that take repetitive work off your team.',
  },
  {
    id: 'growth',
    name: 'Brand & growth',
    text: 'Branding, marketing, SEO and ongoing care that keep new enquiries coming in.',
  },
];

export const services: Service[] = [
  {
    slug: 'erp-development',
    pillar: 'systems',
    name: 'ERP development',
    headline: 'An ERP shaped around how your business actually runs',
    summary: 'Projects, procurement, inventory, billing and accounts in one system your whole team uses.',
    intro:
      'Off-the-shelf ERPs ask you to change how you work. We map your real workflows first, from enquiry to final invoice, and build an ERP around them. Your team gets fewer spreadsheets, and you see every site, store and order without making a single phone call.',
    includes: [
      { title: 'Projects and sites', text: 'Track progress, materials, labour and costs for every project or site in real time.' },
      { title: 'Procurement and inventory', text: 'Purchase requests, vendor quotes, purchase orders, stock movement and reorder alerts.' },
      { title: 'Billing and accounts', text: 'Quotations, invoices, GST-ready billing, payment follow-ups and export for your accountant.' },
      { title: 'HR and attendance', text: 'Attendance, shifts, payroll inputs and field staff tracking.' },
      { title: 'Approvals and roles', text: 'Every person sees only what they need, and every approval leaves a trail.' },
      { title: 'Owner dashboard', text: 'The numbers you check every morning, on one screen and on your phone.' },
    ],
    outcomes: ['One source of truth for the whole company', 'Less dependence on any single employee', 'Faster month-end close and cleaner audits'],
    goodFor: ['construction-real-estate', 'epc-mep', 'solar', 'manufacturing', 'retail-chains'],
  },
  {
    slug: 'crm-development',
    pillar: 'systems',
    name: 'CRM development',
    headline: 'A CRM that makes sure no enquiry slips through',
    summary: 'Capture every lead, assign it, follow up on time and see exactly where each deal stands.',
    intro:
      'Leads come from your website, Meta ads, WhatsApp, walk-ins and referrals. We build a CRM that pulls them all into one pipeline, reminds your team to follow up and shows you which sources actually turn into revenue.',
    includes: [
      { title: 'Lead capture', text: 'Website forms, ad lead forms, WhatsApp and call logs flow straight into the CRM.' },
      { title: 'Pipeline and follow-ups', text: 'Stages that match your sales process, with automatic reminders and task lists.' },
      { title: 'Quotes and proposals', text: 'Generate quotations from the CRM and track when they are opened.' },
      { title: 'WhatsApp and email', text: 'Send confirmations, reminders and updates without leaving the CRM.' },
      { title: 'Sales reports', text: 'Conversion by source, salesperson and stage, updated live.' },
    ],
    outcomes: ['Faster response to every enquiry', 'Clear accountability for each salesperson', 'Marketing spend tied to real revenue'],
    goodFor: ['construction-real-estate', 'solar', 'small-businesses', 'd2c-brands', 'agencies'],
  },
  {
    slug: 'custom-software',
    pillar: 'systems',
    name: 'Custom software & internal tools',
    headline: 'Your own internal tool, built only for your business',
    summary: 'Portals, trackers and admin panels that replace the spreadsheets your team has outgrown.',
    intro:
      'Your business is unique, and your tools should be too. When an off-the-shelf product does 60% of what you need, we build the tool that does all of it: vendor portals, field apps, job trackers, client portals or an admin panel tied to your existing data.',
    includes: [
      { title: 'Internal dashboards', text: 'Admin panels for operations, finance and management.' },
      { title: 'Field and site apps', text: 'Mobile apps for supervisors and field staff, with photos, check-ins and offline use.' },
      { title: 'Client and vendor portals', text: 'Give customers and suppliers a login to track orders, documents and payments.' },
      { title: 'Integrations', text: 'Connect Tally, Zoho, Google Sheets, payment gateways and your existing software.' },
    ],
    outcomes: ['Hours of manual work removed every week', 'Fewer errors from copy-pasting between sheets', 'Software that grows with you'],
    goodFor: ['manufacturing', 'epc-mep', 'agencies', 'small-businesses'],
  },
  {
    slug: 'data-analytics',
    pillar: 'systems',
    name: 'Dashboards & data analytics',
    headline: 'See your whole business in numbers you trust',
    summary: 'KPI dashboards and reports that turn scattered data into decisions.',
    intro:
      'Most businesses already have the data. It sits in five different tools and nobody has time to put it together. We connect your sources, clean the data and build dashboards that answer the questions you actually ask.',
    includes: [
      { title: 'KPI dashboards', text: 'Sales, operations, finance and marketing KPIs in one live view.' },
      { title: 'Data pipelines', text: 'Automatic sync from your ERP, CRM, ads accounts and spreadsheets.' },
      { title: 'Reports', text: 'Scheduled reports in your inbox or on WhatsApp.' },
      { title: 'Forecasting', text: 'Trends and projections for sales, cash flow and inventory.' },
    ],
    outcomes: ['Decisions based on numbers, not guesses', 'Problems caught weeks earlier', 'No more manual weekly reports'],
    goodFor: ['retail-chains', 'manufacturing', 'd2c-brands', 'tech-startups'],
  },
  {
    slug: 'business-consulting',
    pillar: 'systems',
    name: 'Business & product consulting',
    headline: 'A clear plan before a single line of code',
    summary: 'Process mapping, technology roadmaps and product strategy for growing businesses.',
    intro:
      'Before building anything, we sit with you and your team to understand how work moves through your business today, where it breaks and what it should look like in two years. You leave with a roadmap you can act on, whether or not you build it with us.',
    includes: [
      { title: 'Process mapping', text: 'Document how enquiries, orders, projects and payments move today.' },
      { title: 'Digital transformation roadmap', text: 'A phased plan of what to digitise first, and why.' },
      { title: 'Product strategy', text: 'For founders: define the product, the users and the first version worth building.' },
      { title: 'Tech stack and vendor advice', text: 'Build vs buy decisions, tool selection and IT infrastructure planning.' },
    ],
    outcomes: ['A clear order of priorities', 'Budget spent on what matters first', 'Alignment across your team'],
    goodFor: ['small-businesses', 'entrepreneurs', 'manufacturing', 'retail-chains'],
  },
  {
    slug: 'web-development',
    pillar: 'digital',
    name: 'Web & app development',
    headline: 'Websites and apps that bring in business',
    summary: 'Fast, responsive websites, web apps and mobile apps built on modern technology.',
    intro:
      'For most customers, your website or app is their first meeting with your business. We design and build full-stack products that load fast, look sharp on every phone and turn visitors into enquiries.',
    includes: [
      { title: 'Business websites', text: 'Company sites, landing pages and multi-page sites with a CMS you can edit.' },
      { title: 'Web applications', text: 'Booking systems, portals, marketplaces and SaaS products.' },
      { title: 'Mobile apps', text: 'iOS and Android apps for your customers or your team.' },
      { title: 'E-commerce', text: 'Online stores with payments, shipping and inventory sync.' },
      { title: 'Backend and APIs', text: 'Secure databases, APIs and integrations that scale.' },
    ],
    outcomes: ['More enquiries from the same traffic', 'A site you can update yourself', 'Built to grow, not rebuilt every year'],
    goodFor: ['construction-real-estate', 'small-businesses', 'd2c-brands', 'tech-startups'],
  },
  {
    slug: 'mvp-development',
    pillar: 'digital',
    name: 'MVP development',
    headline: 'Launch your first version fast and learn from real users',
    summary: 'A working product in weeks, not months, to validate your idea and raise funding.',
    intro:
      'An MVP is not a half-built product. It is the smallest version that delivers your core value. We help founders cut scope to what matters, design it well and ship it quickly, with a launch plan to match.',
    includes: [
      { title: 'Scope workshop', text: 'Agree the one core problem and the features that solve it.' },
      { title: 'Rapid prototyping', text: 'Clickable prototypes to test with users before development.' },
      { title: 'Core development', text: 'A working web or mobile product, built to extend later.' },
      { title: 'Investor-ready demo', text: 'A polished product and story for your pitch.' },
      { title: 'Launch support', text: 'Analytics, feedback loops and the next iteration plan.' },
    ],
    outcomes: ['A product in users’ hands within weeks', 'Real data before big spending', 'A credible demo for investors'],
    goodFor: ['entrepreneurs', 'tech-startups'],
  },
  {
    slug: 'ui-ux-design',
    pillar: 'digital',
    name: 'UI/UX & web design',
    headline: 'Interfaces your customers and your team enjoy using',
    summary: 'User research, wireframes and visual design for websites, apps and internal tools.',
    intro:
      'Good design is not decoration. It is how quickly a customer finds what they need, and how quickly your staff finish a task. We design interfaces that are simple to use, consistent and on-brand.',
    includes: [
      { title: 'User research', text: 'Interviews and walkthroughs with the people who will use it.' },
      { title: 'Wireframes and prototypes', text: 'Test the flow before anything gets built.' },
      { title: 'Visual design', text: 'Modern, on-brand screens for desktop and mobile.' },
      { title: 'Design systems', text: 'Reusable components so every new screen stays consistent.' },
    ],
    outcomes: ['Higher conversion on key pages', 'Less training needed for staff tools', 'A consistent look across every product'],
    goodFor: ['tech-startups', 'd2c-brands', 'agencies'],
  },
  {
    slug: 'ai-automation',
    pillar: 'automation',
    name: 'Automation & AI',
    headline: 'Take repetitive work off your team’s plate',
    summary: 'Workflow automation, WhatsApp automation and AI assistants that work around the clock.',
    intro:
      'Routine admin eats hours that should go to customers and growth. We find the repetitive tasks in your business, from data entry to follow-ups and reports, and automate them with reliable workflows and AI where it genuinely helps.',
    includes: [
      { title: 'Workflow automation', text: 'Connect your tools so data moves without copy-paste.' },
      { title: 'WhatsApp automation', text: 'Confirmations, reminders, broadcasts and replies through the WhatsApp Business API.' },
      { title: 'AI assistants', text: 'Chatbots and assistants trained on your own documents and processes.' },
      { title: 'Document processing', text: 'Read invoices, bills and forms automatically.' },
      { title: 'Automated reports', text: 'Daily and weekly summaries sent to the right people.' },
    ],
    outcomes: ['Hours saved every month', 'Fewer human errors', 'Faster replies to customers'],
    goodFor: ['small-businesses', 'agencies', 'solar', 'retail-chains'],
  },
  {
    slug: 'cloud-solutions',
    pillar: 'automation',
    name: 'Cloud solutions',
    headline: 'Infrastructure that scales without surprises',
    summary: 'Cloud migration, hosting and infrastructure that stay fast, secure and affordable.',
    intro:
      'We move your software and data to the cloud, or set it up right from day one, so it stays available, backed up and sized for what you actually use.',
    includes: [
      { title: 'Cloud migration', text: 'Move existing systems with minimal disruption.' },
      { title: 'Hosting and infrastructure', text: 'Reliable setups on AWS, Google Cloud, Vercel and others.' },
      { title: 'Backups and recovery', text: 'Automatic backups and a plan for when things go wrong.' },
      { title: 'Cost optimisation', text: 'Right-size your cloud bill.' },
    ],
    outcomes: ['Better uptime', 'Lower hosting costs', 'Data that is safe and recoverable'],
    goodFor: ['tech-startups', 'manufacturing', 'agencies'],
  },
  {
    slug: 'cybersecurity',
    pillar: 'automation',
    name: 'Cybersecurity',
    headline: 'Protect your data, systems and reputation',
    summary: 'Security reviews, access control and safe practices for growing businesses.',
    intro:
      'As more of your business runs on software, a weak password or an open server becomes a business risk. We review your setup, close the gaps and put simple practices in place.',
    includes: [
      { title: 'Security review', text: 'Check your websites, apps, servers and accounts for common weaknesses.' },
      { title: 'Access control', text: 'Roles, permissions and two-factor login across your tools.' },
      { title: 'Secure development', text: 'Security built into everything we ship.' },
      { title: 'Monitoring', text: 'Alerts for suspicious activity and downtime.' },
    ],
    outcomes: ['Fewer vulnerabilities', 'Clear control over who accesses what', 'Peace of mind for you and your clients'],
    goodFor: ['small-businesses', 'tech-startups', 'manufacturing'],
  },
  {
    slug: 'branding',
    pillar: 'growth',
    name: 'Logo & branding',
    headline: 'A brand people remember and trust',
    summary: 'Logos, visual identity and brand guidelines that set you apart.',
    intro:
      'Your brand is more than a logo. It is how customers recognise you, what they expect from you and why they choose you over the next option. We build identities that look premium and stay consistent everywhere.',
    includes: [
      { title: 'Brand strategy', text: 'Positioning, audience and the message you lead with.' },
      { title: 'Logo and visual identity', text: 'Logo, colours, typography and imagery style.' },
      { title: 'Brand guidelines', text: 'A clear guide so every designer and vendor stays on-brand.' },
      { title: 'Brand kit', text: 'Business cards, social templates, letterheads and presentation templates.' },
    ],
    outcomes: ['Instant recognition', 'A more premium perception', 'Consistency across every touchpoint'],
    goodFor: ['entrepreneurs', 'd2c-brands', 'small-businesses'],
  },
  {
    slug: 'digital-marketing',
    pillar: 'growth',
    name: 'Digital marketing',
    headline: 'Marketing that fills your pipeline, not just your feed',
    summary: 'Meta and Google ads, social media, content and funnels tied to real enquiries.',
    intro:
      'Because we also build your website and CRM, we can track an ad all the way to a signed deal. Our marketing is planned around enquiries and revenue, not vanity metrics.',
    includes: [
      { title: 'Paid ads', text: 'Meta and Google campaigns with clear targeting and testing.' },
      { title: 'Social media', text: 'Content calendars, posts and reels that build trust.' },
      { title: 'Funnels and landing pages', text: 'Pages built to convert ad traffic into leads.' },
      { title: 'Email and WhatsApp marketing', text: 'Nurture leads until they are ready to buy.' },
    ],
    outcomes: ['More qualified leads', 'Lower cost per enquiry', 'Clear reporting on what works'],
    goodFor: ['d2c-brands', 'construction-real-estate', 'solar', 'small-businesses'],
  },
  {
    slug: 'seo-growth',
    pillar: 'growth',
    name: 'SEO & growth',
    headline: 'Get found by customers already searching for you',
    summary: 'Technical SEO, local SEO and content that grow organic traffic over time.',
    intro:
      'Search is where buyers go when they are ready. We fix the technical foundation of your site, optimise your Google Business Profile and publish content that ranks for the searches that matter.',
    includes: [
      { title: 'Technical SEO', text: 'Speed, structure, indexing and Core Web Vitals.' },
      { title: 'Local SEO', text: 'Google Business Profile, reviews and local listings.' },
      { title: 'Content', text: 'Pages and articles built around real search demand.' },
      { title: 'Conversion optimisation', text: 'Turn more of that traffic into enquiries.' },
    ],
    outcomes: ['Steady organic traffic', 'Higher Google rankings', 'Lower reliance on paid ads'],
    goodFor: ['construction-real-estate', 'small-businesses', 'd2c-brands'],
  },
  {
    slug: 'maintenance-support',
    pillar: 'growth',
    name: 'Maintenance & support',
    headline: 'We stay after launch',
    summary: 'Updates, fixes, monitoring and improvements to keep everything running.',
    intro:
      'Software needs care after it goes live. Our support plans cover updates, security patches, monitoring, backups and a steady list of improvements, so your systems keep up with your business.',
    includes: [
      { title: 'Updates and patches', text: 'Frameworks, plugins and servers kept current and secure.' },
      { title: 'Monitoring', text: 'Uptime and error alerts, fixed before customers notice.' },
      { title: 'Monthly improvements', text: 'Small features and refinements each month.' },
      { title: 'Priority support', text: 'WhatsApp and email support with clear response times.' },
    ],
    outcomes: ['Fewer outages', 'Software that keeps improving', 'One team that knows your system'],
    goodFor: ['small-businesses', 'retail-chains', 'manufacturing'],
  },
];

export type Solution = {
  slug: string;
  group: 'industries' | 'teams';
  name: string;
  headline: string;
  summary: string;
  problems: string[];
  build: { title: string; text: string }[];
  services: string[];
};

export const solutions: Solution[] = [
  {
    slug: 'construction-real-estate',
    group: 'industries',
    name: 'Construction & real estate',
    headline: 'Run every site and every sale from one system',
    summary: 'Project tracking, material control, site reporting and sales CRMs for builders and developers.',
    problems: [
      'Site updates arrive on WhatsApp, scattered across a dozen chats',
      'Material is ordered twice, or not at all, and nobody knows until work stops',
      'Leads from ads and walk-ins go cold before anyone calls back',
    ],
    build: [
      { title: 'Project and site ERP', text: 'Daily progress reports, labour, material and costs per site.' },
      { title: 'Procurement control', text: 'Indents, POs, GRNs and vendor payments with approvals.' },
      { title: 'Sales CRM', text: 'Lead capture, site visits, bookings and payment schedules.' },
      { title: 'Property websites', text: 'Project websites with 3D and 360° walkthroughs that sell before handover.' },
    ],
    services: ['erp-development', 'crm-development', 'web-development', 'digital-marketing'],
  },
  {
    slug: 'epc-mep',
    group: 'industries',
    name: 'EPC & MEP contractors',
    headline: 'Control projects, people and payments across every contract',
    summary: 'Systems for contractors juggling multiple projects, subcontractors and billing milestones.',
    problems: [
      'Running bills and milestone payments tracked in spreadsheets',
      'No single view of manpower and equipment across projects',
      'Approvals stuck in email threads',
    ],
    build: [
      { title: 'Contract and BOQ tracking', text: 'Scope, quantities, measurements and running bills per contract.' },
      { title: 'Manpower and equipment', text: 'Attendance, allocation and utilisation across sites.' },
      { title: 'Subcontractor portal', text: 'Work orders, bills and documents in one place.' },
      { title: 'Management dashboard', text: 'Margins, cash flow and delays across every project.' },
    ],
    services: ['erp-development', 'custom-software', 'data-analytics'],
  },
  {
    slug: 'solar',
    group: 'industries',
    name: 'Solar companies',
    headline: 'From enquiry to installation to service, in one flow',
    summary: 'Lead management, site surveys, installation tracking and after-sales service for solar businesses.',
    problems: [
      'Hundreds of enquiries, few followed up properly',
      'Survey, subsidy and installation status lives in people’s heads',
      'Service requests after installation are missed',
    ],
    build: [
      { title: 'Solar CRM', text: 'Leads, quotations, site surveys and follow-ups.' },
      { title: 'Installation tracker', text: 'Stages, documents, subsidy status and photos per project.' },
      { title: 'Service desk', text: 'Complaints, AMC visits and technician scheduling.' },
      { title: 'WhatsApp updates', text: 'Automatic status updates to customers at every stage.' },
    ],
    services: ['crm-development', 'ai-automation', 'digital-marketing'],
  },
  {
    slug: 'manufacturing',
    group: 'industries',
    name: 'Manufacturing',
    headline: 'Plan production and see the shop floor in real time',
    summary: 'Production planning, inventory, quality and dispatch systems for manufacturers.',
    problems: [
      'Stock levels never match what the register says',
      'Production delays found out only at dispatch',
      'Reports compiled manually at the end of every month',
    ],
    build: [
      { title: 'Production planning', text: 'Orders, BOMs, job cards and machine schedules.' },
      { title: 'Inventory and stores', text: 'Raw material, WIP and finished goods with live stock.' },
      { title: 'Quality and dispatch', text: 'Inspection checklists, batches and dispatch tracking.' },
      { title: 'Automation', text: 'Automatic reorder alerts and daily production reports.' },
    ],
    services: ['erp-development', 'data-analytics', 'ai-automation'],
  },
  {
    slug: 'retail-chains',
    group: 'industries',
    name: 'Retail outlet chains',
    headline: 'Every outlet, every rupee, visible from one screen',
    summary: 'Multi-outlet sales, stock, staff and customer systems for retail chains and franchises.',
    problems: [
      'Each outlet reports sales differently, and late',
      'Stock transfers between outlets are hard to track',
      'No idea who your repeat customers are',
    ],
    build: [
      { title: 'Outlet dashboard', text: 'Sales, stock and staff performance per outlet, live.' },
      { title: 'Inventory and transfers', text: 'Central stock with transfer and reorder workflows.' },
      { title: 'Customer loyalty', text: 'Customer database, offers and WhatsApp campaigns.' },
      { title: 'Online store', text: 'E-commerce connected to the same inventory.' },
    ],
    services: ['erp-development', 'data-analytics', 'web-development', 'ai-automation'],
  },
  {
    slug: 'entrepreneurs',
    group: 'teams',
    name: 'Entrepreneurs',
    headline: 'Turn your idea into a product people can use',
    summary: 'Product strategy, branding and MVPs for first-time and serial founders.',
    problems: [
      'Brilliant ideas stuck in planning loops',
      'Dev agencies quoting months and lakhs before you have validated anything',
      'No clear brand or launch plan',
    ],
    build: [
      { title: 'A working product', text: 'An MVP scoped to what your first users need.' },
      { title: 'A clear brand', text: 'Name, logo and identity that feel established from day one.' },
      { title: 'A launch strategy', text: 'Landing page, early marketing and feedback loops.' },
    ],
    services: ['mvp-development', 'branding', 'business-consulting'],
  },
  {
    slug: 'tech-startups',
    group: 'teams',
    name: 'Tech startups',
    headline: 'Ship faster with a senior team on call',
    summary: 'Scalable architecture, product design and extra development capacity for startups.',
    problems: [
      'Roadmap moving faster than your team can hire',
      'Early technical decisions that will not scale',
      'Investor deadlines that cannot slip',
    ],
    build: [
      { title: 'Product development', text: 'Features shipped by an experienced full-stack team.' },
      { title: 'Architecture review', text: 'A stack and infrastructure plan that scales.' },
      { title: 'Design system', text: 'Consistent, polished UI as the product grows.' },
    ],
    services: ['web-development', 'ui-ux-design', 'cloud-solutions'],
  },
  {
    slug: 'small-businesses',
    group: 'teams',
    name: 'Small businesses',
    headline: 'Enterprise-grade tools without the enterprise price',
    summary: 'Websites, CRMs and automation sized for growing small businesses.',
    problems: [
      'The owner is the bottleneck for every decision',
      'Customers slip through the cracks as volume grows',
      'Too many tools that do not talk to each other',
    ],
    build: [
      { title: 'A website that sells', text: 'Modern, fast and easy to update.' },
      { title: 'A simple CRM', text: 'Every enquiry tracked and followed up.' },
      { title: 'Automation', text: 'Invoices, reminders and reports that run themselves.' },
    ],
    services: ['web-development', 'crm-development', 'ai-automation'],
  },
  {
    slug: 'd2c-brands',
    group: 'teams',
    name: 'D2C brands',
    headline: 'A store, a brand and the data to scale both',
    summary: 'E-commerce, branding, performance marketing and analytics for direct-to-consumer brands.',
    problems: [
      'Rising ad costs with no clarity on what converts',
      'A store that loads slowly on mobile',
      'Orders, inventory and customer data in separate tools',
    ],
    build: [
      { title: 'High-converting store', text: 'Fast e-commerce built for mobile buyers.' },
      { title: 'Brand identity', text: 'Packaging-ready branding that stands out.' },
      { title: 'Growth analytics', text: 'Revenue, repeat rate and ad performance in one view.' },
    ],
    services: ['web-development', 'branding', 'digital-marketing', 'data-analytics'],
  },
  {
    slug: 'agencies',
    group: 'teams',
    name: 'Agencies',
    headline: 'Your white-label tech team',
    summary: 'Development capacity for marketing and creative agencies, on demand.',
    problems: [
      'Saying no to client projects because you lack developers',
      'Freelancers who disappear mid-project',
      'Hiring full-time for work that comes in waves',
    ],
    build: [
      { title: 'Expanded service offering', text: 'Offer websites, apps and automation under your brand.' },
      { title: 'Consistent quality', text: 'An experienced team following best practices on every job.' },
      { title: 'Flexible capacity', text: 'Scale up or down with your project load.' },
    ],
    services: ['web-development', 'custom-software', 'ai-automation'],
  },
];

export const testimonials = [
  {
    quote:
      'Butterslate transformed our outdated system into a cutting-edge platform that has completely changed how we operate. Their team took the time to understand our business challenges and delivered a solution that exceeded our expectations.',
    name: 'Satish Sourav Patra',
    role: 'MD, NESS',
  },
  {
    quote:
      'The level of expertise and attention to detail Butterslate brought to our project was impressive. They not only delivered an exceptional website, but also gave us valuable insights to improve our digital strategy.',
    name: 'Sushriseema Mohanty',
    role: 'COO, Narayani Media Solutions',
  },
];

export const process = [
  { title: 'Discover', text: 'We learn how your business runs today: the people, the paperwork, the bottlenecks.' },
  { title: 'Map & design', text: 'We map the workflows and design the screens with the people who will use them.' },
  { title: 'Build', text: 'We build in short cycles and show you working software every week or two.' },
  { title: 'Test & train', text: 'We test with real data and train your team until they are confident.' },
  { title: 'Launch & support', text: 'We go live, watch closely and keep improving it with you.' },
];

export const formAction = (kind: string) =>
  contact.formEndpoint.startsWith('https://script.google.com/')
    ? contact.formEndpoint
    : kind === 'kpi' ? contact.fallbackKpiForm : contact.fallbackForm;

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug)!;

// Photography: Unsplash (free licence), served from Unsplash's CDN.
export const photos = {
  siteTeam: 'photo-1768926968986-a88590ce5025',
  crane: 'photo-1673978481178-b4d72cfd2fb9',
  inspectors: 'photo-1694521787193-9293daeddbaa',
  factory: 'photo-1581091212991-8891c7d4bd9b',
  assembly: 'photo-1589793463357-5fb813435467',
  solarField: 'photo-1509391366360-2e959784a276',
  solarRoof: 'photo-1624397640148-949b1732bb0a',
  store: 'photo-1441986300917-64674bd600d8',
  aisle: 'photo-1578916171728-46686eac8d58',
  warehouse: 'photo-1553413077-190dd305871c',
  boxes: 'photo-1586528116311-ad8dd3c8310d',
  team: 'photo-1522071820081-009f0129c71c',
  meeting: 'photo-1521737604893-d14cc237f11d',
  analytics: 'photo-1551288049-bebda4e38f71',
  laptop: 'photo-1460925895917-afdab827c52f',
  siteManager: 'photo-1716037991590-c975184b37df',
} as const;
export type PhotoKey = keyof typeof photos;
export const img = (key: PhotoKey, w = 1200, h?: number) =>
  `https://images.unsplash.com/${photos[key]}?auto=format&fit=crop&q=72&w=${w}${h ? `&h=${h}` : ''}`;

export const srcset = (key: PhotoKey, widths: number[], ratio?: number) =>
  widths.map((w) => `${img(key, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ');

export const pillarPhoto: Record<string, PhotoKey> = { systems: 'analytics', digital: 'laptop', automation: 'warehouse', growth: 'store' };
export const solutionPhoto: Record<string, PhotoKey> = {
  'construction-real-estate': 'crane',
  'epc-mep': 'inspectors',
  solar: 'solarRoof',
  manufacturing: 'factory',
  'retail-chains': 'aisle',
  entrepreneurs: 'meeting',
  'tech-startups': 'team',
  'small-businesses': 'boxes',
  'd2c-brands': 'store',
  agencies: 'laptop',
};

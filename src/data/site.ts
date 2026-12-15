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
    name: 'Operations software',
    text: 'ERPs, plant and site systems, field apps and portals built around how your operation actually runs.',
  },
  {
    id: 'automation',
    name: 'Automation & AI',
    text: 'Workflows, WhatsApp, document reading and AI agents that take repetitive work and blind spots off your team.',
  },
  {
    id: 'digital',
    name: 'Apps & integrations',
    text: 'Mobile apps for the field, web apps for the office, and integrations with Tally, SAP and the tools you already use.',
  },
  {
    id: 'growth',
    name: 'Brand & presence',
    text: 'The basics, done properly: websites, branding, decks and collateral for companies that sell to serious buyers.',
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
    goodFor: ['energy-renewables', 'mining-natural-resources', 'construction-infrastructure', 'manufacturing-plants', 'ports-shipping-logistics'],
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
    goodFor: ['construction-infrastructure', 'energy-renewables'],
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
    goodFor: ['mining-natural-resources', 'manufacturing-plants', 'energy-renewables', 'ports-shipping-logistics'],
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
    goodFor: ['energy-renewables', 'mining-natural-resources', 'manufacturing-plants', 'ports-shipping-logistics'],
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
    goodFor: ['manufacturing-plants', 'ports-shipping-logistics'],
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
    goodFor: ['construction-infrastructure'],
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
    goodFor: [],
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
    goodFor: [],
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
    goodFor: ['energy-renewables', 'mining-natural-resources', 'manufacturing-plants', 'ports-shipping-logistics'],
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
    goodFor: ['ports-shipping-logistics', 'manufacturing-plants', 'energy-renewables'],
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
    goodFor: ['manufacturing-plants', 'energy-renewables', 'ports-shipping-logistics'],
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
    goodFor: [],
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
    goodFor: ['construction-infrastructure', 'energy-renewables'],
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
    goodFor: ['construction-infrastructure'],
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
    goodFor: ['ports-shipping-logistics', 'manufacturing-plants'],
  },
];

// The Operations Core: six engines every work-heavy industry runs on.
// Every sector page shows the same six, in that industry's own words.
export const engines = [
  { id: 'workforce', name: 'Workforce', line: 'People, shifts and contractors', text: 'Geo and face attendance, shift rosters, contract labour, safety permits, training records and payroll inputs, across every site and gate.' },
  { id: 'assets', name: 'Sites & assets', line: 'Plants, sites, machines, vessels', text: 'Daily site and plant logs, inspections, breakdowns, preventive maintenance and uptime for every machine, turbine, truck or crane.' },
  { id: 'procurement', name: 'Procurement & stores', line: 'Indent to PO to GRN', text: 'Indents, RFQs, approvals, purchase orders, GRNs, vendor portals and live stock across stores and yards.' },
  { id: 'movement', name: 'Production & movement', line: 'What gets made, moved and dispatched', text: 'Production plans, job cards, weighbridge and gate entries, trips, dispatch and delivery proof.' },
  { id: 'money', name: 'Money & compliance', line: 'Costs, bills and statutory records', text: 'Cost per site, plant or trip, running bills, Tally or SAP sync, statutory registers and an audit trail on every approval.' },
  { id: 'command', name: 'Command & AI', line: 'One screen, plus agents that watch it', text: 'Live dashboards for owners and plant heads, and AI agents that flag delays, leakage and bottlenecks before they cost you.' },
] as const;
export type EngineId = (typeof engines)[number]['id'];

export type Sector = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  summary: string;
  sub: string[];
  photo: PhotoKey;
  stat: { value: string; label: string; source: string; href: string };
  problems: string[];
  core: Record<EngineId, string>;
  build: { title: string; text: string }[];
  services: string[];
};

export const sectors: Sector[] = [
  {
    slug: 'energy-renewables',
    name: 'Energy & renewables',
    short: 'Solar, wind, power and O&M',
    headline: 'Keep every megawatt, every technician and every spare part accounted for',
    summary: 'Project, O&M and workforce systems for solar and wind developers, EPCs, power utilities and O&M contractors.',
    sub: ['Solar EPC & IPPs', 'Wind farms', 'Power & transmission', 'O&M contractors'],
    photo: 'windFarm',
    stat: { value: '300 GW', label: 'non-fossil capacity installed in India by July 2026, and the target is 500 GW by 2030', source: 'MNRE via Mercom', href: 'https://mercomindia.com/indias-non-fossil-power-capacity-crosses-300-gw' },
    problems: [
      'Generation and downtime reports are stitched together from SCADA exports and WhatsApp photos',
      'Cleaning, inspection and breakdown work across dozens of plants is tracked in spreadsheets',
      'Spares sit at one site while another waits days for the same part',
    ],
    core: {
      workforce: 'Technician attendance, cleaning crews, permits to work',
      assets: 'Plants, inverters, turbines, transformers and their maintenance',
      procurement: 'Modules, spares and BOS material across project sites',
      movement: 'Installation progress, commissioning and handover stages',
      money: 'Project costing, milestone billing, warranty and AMC claims',
      command: 'Plant performance, availability and loss reasons on one screen',
    },
    build: [
      { title: 'O&M command system', text: 'Work orders, preventive schedules, cleaning cycles and breakdown logs for every plant.' },
      { title: 'Project execution tracker', text: 'Survey to commissioning: stages, documents, photos and approvals per site.' },
      { title: 'Spares and stores', text: 'Live stock of modules, inverters and spares across sites, with transfers and reorder alerts.' },
      { title: 'Generation reporting', text: 'Daily and monthly plant reports for owners and investors, built automatically.' },
    ],
    services: ['erp-development', 'custom-software', 'data-analytics', 'ai-automation'],
  },
  {
    slug: 'mining-natural-resources',
    name: 'Mining & natural resources',
    short: 'Mines, quarries, minerals and metals',
    headline: 'Run the pit, the plant and the fleet from one system',
    summary: 'Production, fleet, safety and workforce systems for mines, quarries, mineral processors and metals plants.',
    sub: ['Coal & mineral mines', 'Quarries & aggregates', 'Minerals & metals', 'Oil & gas services'],
    photo: 'mineHaul',
    stat: { value: '10–15%', label: 'efficiency Indian mining and metals companies can gain through digitalisation and automation', source: 'FICCI–CRISIL report', href: 'https://www.tribuneindia.com/news/business/digital-transformation-could-boost-indian-mining-metals-competitiveness-by-15-ficci-crisil-report' },
    problems: [
      'Shift production, trips and diesel are written in registers and keyed in days later',
      'Contractor manpower and machine hours are billed on trust, not on records',
      'Safety checks and statutory registers live on paper until an inspection',
    ],
    core: {
      workforce: 'Shift attendance, contractor manpower, safety training and permits',
      assets: 'Excavators, dumpers, crushers and conveyors with hours and breakdowns',
      procurement: 'Diesel, explosives, spares and consumables with issue control',
      movement: 'Trips, weighbridge tickets, stockpiles and dispatch',
      money: 'Cost per tonne, contractor billing and statutory returns',
      command: 'Production versus plan, fleet use and diesel per tonne, live',
    },
    build: [
      { title: 'Mine production system', text: 'Shift-wise excavation, trips and tonnage with weighbridge integration.' },
      { title: 'Fleet and diesel control', text: 'Machine hours, fuel issues, breakdowns and utilisation for every vehicle.' },
      { title: 'Contractor and workforce', text: 'Attendance, manpower deployment and contractor bills based on actual records.' },
      { title: 'Safety and compliance', text: 'Digital checklists, incident reports and statutory registers ready for inspection.' },
    ],
    services: ['erp-development', 'custom-software', 'data-analytics', 'ai-automation'],
  },
  {
    slug: 'construction-infrastructure',
    name: 'Construction & infrastructure',
    short: 'Builders, real estate, EPC and MEP',
    headline: 'Every site, every contractor and every rupee, visible every day',
    summary: 'Site, labour, material, billing and sales systems for builders, developers, EPC, MEP and infrastructure contractors.',
    sub: ['Builders & real estate', 'EPC contractors', 'MEP contractors', 'Infrastructure projects'],
    photo: 'crane',
    stat: { value: '₹5.66 lakh Cr', label: 'cumulative cost overrun on India’s large central infrastructure projects (April 2026)', source: 'MoSPI via Business Today', href: 'https://www.businesstoday.in/industry/infra/story/here-are-the-infra-projects-that-have-reported-cost-overruns-over-rs-5-lakh-crore-533298-2026-05-26' },
    problems: [
      'The labour register says twelve people worked today; eight turned up',
      'Material moves between sites on a phone call and never reaches the books',
      'Running bills and RERA reports take days to assemble from scattered files',
    ],
    core: {
      workforce: 'Site labour, subcontractor gangs, supervisors and wages',
      assets: 'Sites, towers, equipment and daily progress reports',
      procurement: 'Indents, POs, GRNs and material transfers between sites',
      movement: 'Work done against BOQ, stage completion and handovers',
      money: 'Site-wise costing, RA bills, buyer collections and RERA reports',
      command: 'Profit, progress and leakage per site, every week',
    },
    build: [
      { title: 'Site accounting (SiteLedger)', text: 'Cash book, expenses and receipts per site, with monthly PDF and Excel reports.' },
      { title: 'Site and labour tracking', text: 'Daily progress, geo-tagged attendance and subcontractor ledgers.' },
      { title: 'Procurement control', text: 'Indents, POs, GRNs and vendor payments with approvals.' },
      { title: 'Sales CRM and collections', text: 'Leads, bookings, demand letters and payment follow-ups for developers.' },
    ],
    services: ['erp-development', 'crm-development', 'custom-software', 'data-analytics'],
  },
  {
    slug: 'manufacturing-plants',
    name: 'Manufacturing & plants',
    short: 'Factories, process plants and workshops',
    headline: 'See the shop floor, the stores and the dispatch bay in real time',
    summary: 'Production planning, inventory, quality, maintenance and dispatch systems for manufacturers and process plants.',
    sub: ['Discrete manufacturing', 'Process plants', 'Fabrication & engineering', 'Industrial suppliers'],
    photo: 'blastFurnace',
    stat: { value: '21%', label: 'of Indian MSMEs surveyed use ERP or customised business software', source: 'CII–ISB survey via Policy Circle', href: 'https://www.policycircle.org/industry/ai-adoption-lift-msme-productivity/' },
    problems: [
      'Stock in the system never matches stock in the store',
      'Delays are discovered at dispatch, not on the shop floor',
      'Month-end reports are built by hand from five registers',
    ],
    core: {
      workforce: 'Shift attendance, operator skills and contract labour',
      assets: 'Machines, moulds and utilities with preventive maintenance',
      procurement: 'Raw material, BOM-driven purchase and vendor follow-up',
      movement: 'Job cards, WIP, quality checks, batches and dispatch',
      money: 'Cost per unit, GST billing and Tally or SAP sync',
      command: 'OEE, output versus plan and stock-outs at a glance',
    },
    build: [
      { title: 'Production planning', text: 'Orders, BOMs, job cards and machine schedules.' },
      { title: 'Inventory and stores', text: 'Raw material, WIP and finished goods with live stock and reorder alerts.' },
      { title: 'Quality and maintenance', text: 'Inspection checklists, batch records and preventive maintenance.' },
      { title: 'Dispatch and billing', text: 'Dispatch planning, e-way bills, invoices and delivery proof.' },
    ],
    services: ['erp-development', 'custom-software', 'data-analytics', 'ai-automation'],
  },
  {
    slug: 'ports-shipping-logistics',
    name: 'Ports, shipping & logistics',
    short: 'Docks, terminals, fleets and procurement',
    headline: 'Track every container, truck, vessel and purchase from gate to gate',
    summary: 'Yard, berth, fleet, warehouse and procurement systems for port operators, shipping agents, logistics companies and supply chains.',
    sub: ['Ports & docks', 'Shipping & agencies', 'Logistics & fleets', 'Procurement & supply chain'],
    photo: 'portDusk',
    stat: { value: '915 MT', label: 'cargo handled by India’s major ports in FY 2025–26, up 7%', source: 'Ministry of Ports, Shipping and Waterways', href: 'https://www.drishtiias.com/daily-updates/daily-news-analysis/indias-major-ports-surge-with-record-cargo' },
    problems: [
      'Gate, yard and berth updates move by phone, radio and paper slips',
      'Trucks wait because nobody knows which load is ready',
      'Purchase requests are approved on email and compared in Excel',
    ],
    core: {
      workforce: 'Gang and shift rosters, drivers and port labour',
      assets: 'Cranes, reach stackers, trucks, vessels and their maintenance',
      procurement: 'Requisitions, vendor quotes, POs and approvals',
      movement: 'Gate in and out, yard position, trips, tracking and proof of delivery',
      money: 'Cost per trip or container, detention, billing and reconciliation',
      command: 'Turnaround, utilisation and delays across every location',
    },
    build: [
      { title: 'Yard and gate system', text: 'Gate entries, container and cargo positions, and berth schedules.' },
      { title: 'Fleet and trip management', text: 'Trips, drivers, fuel, tolls, tracking and delivery proof.' },
      { title: 'Procure-to-pay', text: 'Requisition to payment with approvals, vendor portal and spend analytics.' },
      { title: 'Warehouse and inventory', text: 'Inbound, storage, picking and outbound with live stock.' },
    ],
    services: ['erp-development', 'custom-software', 'ai-automation', 'cloud-solutions'],
  },
];

export const sectorBySlug = (slug: string) => sectors.find((s) => s.slug === slug)!;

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
  windFarm: 'photo-1548337138-e87d889cc369',
  windAerial: 'photo-1452179535021-368bb0edc3a8',
  mineHaul: 'photo-1786209273552-3b57dec47c94',
  mineConveyor: 'photo-1787393718167-b24c8e6a89d6',
  portDusk: 'photo-1590496793907-4d66e2994b4d',
  containers: 'photo-1562892302-97faedd66f1c',
  cargoShip: 'photo-1605745341112-85968b19335b',
  blastFurnace: 'photo-1787285724892-38c3cb5fbbdb',
  plantInterior: 'photo-1496247749665-49cf5b1022e9',
  pylon: 'photo-1509391111737-9b07f052f6b6',
  truckLot: 'photo-1492168732976-2676c584c675',
} as const;
export type PhotoKey = keyof typeof photos;
export const img = (key: PhotoKey, w = 1200, h?: number) =>
  `https://images.unsplash.com/${photos[key]}?auto=format&fit=crop&q=72&w=${w}${h ? `&h=${h}` : ''}`;

export const pillarPhoto: Record<string, PhotoKey> = { systems: 'analytics', digital: 'laptop', automation: 'warehouse', growth: 'store' };

// How every engagement starts and grows: the same path in every industry.
export const ladder = [
  { title: 'Operations audit', text: 'Free. We map one workflow with your team and show where hours and money leak.' },
  { title: 'Automation map', text: 'A one-page plan: what to automate first, in what order, with budget and timeline.' },
  { title: 'First engine live', text: 'One module, such as attendance, stores or plant logs, running in weeks, not quarters.' },
  { title: 'Your BIOS', text: 'Every engine connected on one database, synced with Tally, SAP or your ERP.' },
  { title: 'AI on watch', text: 'Agents that read your data daily and flag delays, leakage and bottlenecks.' },
];

// Public figures used on the site, each with its source.
export const proofs = sectors.map((s) => ({ ...s.stat, sector: s.name, slug: s.slug }));

// Real imagery from the owner's original sparkpair.dev public/ folder,
// referenced by public path exactly as pushed in razajp/experiment.
// Vite copies public/ into dist/ as-is, so a clone runs without extra assets.
// Screenshot counts match the actual files in public/images/<slug>/.
const shotCounts={
 'garmentsos-pro':3,'textradeos':3,'novainvoice':3,'garmentsos':5,
 'edusaas':4,'embroideryos':4,'ad-duha':4,'aquaflow':3,
 'sidcup-family-golf':3,'equilibrium':3,
}
const imagesFor=slug=>({
 cover:`${import.meta.env.BASE_URL}images/${slug}/${slug}.webp`,
 shots:Array.from({length:shotCounts[slug]||0},(_,i)=>`${import.meta.env.BASE_URL}images/${slug}/screenshot_${i+1}.webp`),
})
export const services=[
 {n:'01',t:'Web & Mobile Apps',d:'Fast, scalable web and mobile products designed around real workflows — from MVP to enterprise platforms.',tags:['React / Next.js','React Native','PWAs']},
 {n:'02',t:'eCommerce Solutions',d:'Storefronts and commerce engines that convert: catalogues, checkout, payments and order operations in one flow.',tags:['Storefronts','Payments','Order ops']},
 {n:'03',t:'ERP / CRM / HRM',d:'Custom business systems for inventory, production, sales and people — built around how your operation actually runs.',tags:['Garment ERP','Inventory','Production']},
 {n:'04',t:'POS & Hardware Integration',d:'Point-of-sale and device integration that keeps counters, printers, scanners and stock in perfect sync.',tags:['POS','Printers','Scanners']},
 {n:'05',t:'Automation',d:'AI agents and workflow automation that remove repetitive admin, follow-ups and manual data entry.',tags:['AI agents','Workflows','Integrations']},
 {n:'06',t:'Support & Maintenance',d:'Monitoring, updates and continuous improvement so your product stays fast, secure and reliable after launch.',tags:['SLA support','Updates','Optimisation']},
]
export const projects=[
 {name:'GarmentsOS PRO',slug:'garmentsos-pro',cat:'Enterprise Garment ERP',desc:'Local-first garment ERP for production, inventory, orders and accounts — built for factory floors.',about:'A complete operating system for garment businesses: style-wise orders, cutting to packing production stages, fabric and accessory stock, and accounts, all running local-first so the floor never stops.',stack:['React','TypeScript','Electron','SQLite','Tailwind'],deliver:['Production tracking','Inventory & stock','Order management','Windows desktop app'],hue:18,metric:'Windows v1.0.1'},
 {name:'TexTradeOS',slug:'textradeos',cat:'Textile Trading Platform',desc:'Trading, lot management and dispatch for textile businesses, from purchase to delivery.',about:'End-to-end textile trading: purchase lots, grey and finished stock, sales contracts, dispatch and party ledgers in one connected workspace.',stack:['Next.js','TypeScript','PostgreSQL','Tailwind'],deliver:['Lot management','Sales contracts','Dispatch','Party ledgers'],hue:32,metric:'Trade → dispatch'},
 {name:'Nova Invoice',slug:'novainvoice',cat:'FBR Invoicing',desc:'FBR-compliant digital invoicing with real-time submission and clean reporting.',about:'Digital invoicing aligned with FBR requirements: invoice creation, real-time submission, QR verification and audit-ready reports for finance teams.',stack:['Next.js','React','Supabase','PostgreSQL'],deliver:['FBR submission','QR invoices','Reports','Multi-branch'],hue:210,metric:'FBR ready'},
 {name:'GarmentsOS',slug:'garmentsos',cat:'Garment Management',desc:'Orders, production stages and size/colour inventory for growing garment units.',about:'The original garment management system: order booking, stage-wise production, size and colour inventory, and dispatch tracking for small and mid-size units.',stack:['React','Node.js','MySQL','Tailwind'],deliver:['Order booking','Stage tracking','Size/colour stock'],hue:140,metric:'Cutting → packing'},
 {name:'EduSaaS',slug:'edusaas',cat:'Education Platform',desc:'Multi-tenant school management: students, fees, attendance and parent communication.',about:'A SaaS platform for schools and institutes: admissions, fee challans, attendance, results and parent notifications across multiple campuses.',stack:['Next.js','TypeScript','Supabase','PostgreSQL'],deliver:['Admissions','Fees','Attendance','Parent app'],hue:265,metric:'Multi-campus'},
 {name:'EmbroideryOS',slug:'embroideryos',cat:'Embroidery Production',desc:'Design orders, machine scheduling and metre-wise thread stock for embroidery units.',about:'Built for embroidery houses: design-wise orders, machine allocation, stitch counts and metre-wise stock so nothing is lost between design and delivery.',stack:['React','TypeScript','Node.js','PostgreSQL'],deliver:['Design orders','Machine scheduling','Metre stock'],hue:320,metric:'Design → delivery'},
 {name:'Ad-Duha Manager',slug:'ad-duha',cat:'Operations Manager',desc:'Day-to-day operations, tasks and records management for a growing organisation.',about:'A calm operations hub: tasks, records, approvals and reporting that replaced scattered registers and spreadsheets.',stack:['React','Supabase','Tailwind'],deliver:['Tasks','Records','Approvals','Reports'],hue:90,metric:'Registers → system'},
 {name:'AquaFlow',slug:'aquaflow',cat:'Water Operations',desc:'Orders, delivery routes and billing for water distribution businesses.',about:'Route-wise orders, bottle tracking, delivery status and monthly billing for water distribution operations.',stack:['Next.js','React','PostgreSQL'],deliver:['Route orders','Delivery tracking','Billing'],hue:195,metric:'Route smart'},
 {name:'Sidcup Family Golf',slug:'sidcup-family-golf',cat:'Booking Experience',desc:'A playful booking and membership experience for a family golf venue.',about:'Tee-time booking, memberships and events wrapped in a friendly, animated web experience for families.',stack:['Next.js','TypeScript','Tailwind'],deliver:['Bookings','Memberships','Events'],hue:120,metric:'Book in minutes'},
 {name:'Equilibrium',slug:'equilibrium',cat:'Wellness Platform',desc:'Classes, schedules and member management for a wellness studio.',about:'Class schedules, instructor management, member plans and payments for a boutique wellness studio.',stack:['React','Supabase','Tailwind'],deliver:['Schedules','Members','Payments'],hue:170,metric:'Calm operations'},
]
projects.forEach(p=>Object.assign(p,imagesFor(p.slug)))
export const team=[
 {name:'Hasan Raza',photo:`${import.meta.env.BASE_URL}hasan.webp`,role:'Co-Founder & Lead Software Engineer',initials:'HR',bio:'Leads product engineering at SparkPair, turning messy business operations into clean, fast software. Specialises in ERP systems for garment and textile businesses, full-stack web platforms and automation that teams actually enjoy using.',expertise:['ERP & garment systems','Full-stack engineering','Product strategy','AI automation'],achievements:['150+ projects delivered with the studio','Built GarmentsOS product line','Karachi-based, 3+ years building for industry']},
 {name:'Muhammad Hassan',photo:`${import.meta.env.BASE_URL}hassan_prof.webp`,role:'Co-Founder & Technical Lead',initials:'MH',bio:'Owns architecture and technical direction at SparkPair — databases, integrations and the unglamorous reliability work that keeps client systems running every day. Believes great software is invisible: it just works.',expertise:['System architecture','Databases & APIs','Hardware integration','DevOps & reliability'],achievements:['Technical lead across studio projects','POS & hardware integration specialist','Karachi-based, 3+ years with SparkPair']},
]
export const processSteps=[
 {n:'01',t:'Discover',d:'We map your operation, users and constraints before writing a line of code.'},
 {n:'02',t:'Design',d:'Flows, interfaces and motion designed as one system, reviewed with you early.'},
 {n:'03',t:'Build',d:'Weekly visible progress: working software, not status decks.'},
 {n:'04',t:'Launch',d:'Data migration, training and go-live support on the floor, not just on Zoom.'},
 {n:'05',t:'Grow',d:'Measure, refine and automate the next bottleneck, month after month.'},
]

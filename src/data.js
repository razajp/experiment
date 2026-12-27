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
 {n:'01',t:'Websites',d:'Fast, clear websites that explain what you offer and help visitors contact you or buy from you.',tags:['Web design','Development','SEO-ready']},
 {n:'02',t:'Web Apps & SaaS',d:'Custom web apps, customer portals and SaaS products. We make hard tasks, user roles and large data easy to use.',tags:['React / Next.js','Portals','SaaS']},
 {n:'03',t:'Mobile Apps',d:'iOS and Android apps that are easy to use from day one. They work with the same system as your website or web app.',tags:['iOS & Android','React Native','PWAs']},
 {n:'04',t:'Ecommerce',d:'Online stores and ordering systems with clear product pages, easy checkout, payments and simple order management.',tags:['Storefronts','Payments','Marketplaces']},
 {n:'05',t:'Business Systems',d:'ERP, CRM, HRM, POS and internal tools for stock, sales, staff and daily work. Strong inside, simple on screen.',tags:['ERP / CRM','POS','Integrations']},
 {n:'06',t:'AI & Automation',d:'AI tools, chatbots and automation that connect with your current tools and save your team from repeated manual work.',tags:['AI agents','Chatbots','Workflows']},
 {n:'07',t:'UI/UX Design',d:'Clear user flows and modern screen design, so people understand your product from the first click.',tags:['UX strategy','UI design','Design systems']},
 {n:'08',t:'Growth & Support',d:'SEO, analytics, speed fixes and ongoing support, so your product keeps getting better after launch.',tags:['Technical SEO','Analytics','Maintenance']},
]
export const projects=[
 {name:'GarmentsOS PRO',slug:'garmentsos-pro',cat:'Garment ERP Software',desc:'Software for production, stock, orders and accounts. It also works without internet.',about:'One system for garment businesses. It manages orders, production steps from cutting to packing, fabric and accessory stock, and accounts. It works locally, so daily work does not stop when the internet does.',problem:'Orders, production, stock and accounts were hard to follow in one place, and daily work still had to run when the internet was down.',stack:['React','TypeScript','Electron','SQLite','Tailwind'],deliver:['Production tracking','Stock management','Order management','Windows desktop app'],hue:18,metric:'Windows v1.0.1'},
 {name:'TexTradeOS',slug:'textradeos',cat:'Textile Trading Software',desc:'Software for textile trading, lots and delivery, from purchase to dispatch.',about:'Manage purchase lots, raw and finished stock, sales deals, dispatch and customer accounts in one place.',problem:'Purchase lots, stock, sales deals and dispatch were tracked in separate places, so the full picture was hard to see.',stack:['Next.js','TypeScript','PostgreSQL','Tailwind'],deliver:['Lot management','Sales contracts','Dispatch','Customer accounts'],hue:32,metric:'Purchase to delivery'},
 {name:'Nova Invoice',slug:'novainvoice',cat:'Digital Invoicing',desc:'Digital invoices that follow FBR rules, with fast submission and clear reports.',about:'Create invoices, send them to FBR, add QR codes for checking, and get clear reports for your finance team.',problem:'Invoices had to follow FBR rules and be sent on time, without slow manual steps for the finance team.',stack:['Next.js','React','Supabase','PostgreSQL'],deliver:['FBR submission','QR invoices','Reports','Many branches'],hue:210,metric:'FBR ready'},
 {name:'GarmentsOS',slug:'garmentsos',cat:'Garment Management Software',desc:'Orders, production steps and stock by size and color for growing garment businesses.',about:'Book orders, track each production step, manage stock by size and color, and follow dispatch. Built for small and mid-size garment businesses.',problem:'Growing garment teams needed a clear way to follow orders, production steps and stock by size and color.',stack:['React','Node.js','MySQL','Tailwind'],deliver:['Order booking','Stage tracking','Size/colour stock'],hue:140,metric:'Cutting to packing'},
 {name:'EduSaaS',slug:'edusaas',cat:'School Management Software',desc:'School software for students, fees, attendance and messages to parents.',about:'A cloud system for schools and institutes. It manages admissions, fees, attendance, results and parent messages across campuses.',problem:'Schools needed one clear system for admissions, fees, attendance, results and parent messages across campuses.',stack:['Next.js','TypeScript','Supabase','PostgreSQL'],deliver:['Admissions','Fees','Attendance','Parent app'],hue:265,metric:'Multi-campus'},
 {name:'EmbroideryOS',slug:'embroideryos',cat:'Embroidery Software',desc:'Design orders, machine planning and thread stock by meter for embroidery businesses.',about:'Manage orders by design, plan machines, count stitches and track stock by meter, so nothing gets lost before delivery.',problem:'Design orders, machine plans and thread stock were easy to lose track of before delivery.',stack:['React','TypeScript','Node.js','PostgreSQL'],deliver:['Design orders','Machine planning','Stock by meter'],hue:320,metric:'Design to delivery'},
 {name:'Ad-Duha Manager',slug:'ad-duha',cat:'Business Management Software',desc:'Daily work, tasks and records for a growing business.',about:'One clear place for tasks, records, approvals and reports. It replaced paper books and many spreadsheets.',problem:'Daily tasks, records and approvals were spread across paper books and many spreadsheets.',stack:['React','Supabase','Tailwind'],deliver:['Tasks','Records','Approvals','Reports'],hue:90,metric:'Paper to software'},
 {name:'AquaFlow',slug:'aquaflow',cat:'Water Delivery Software',desc:'Orders, delivery routes and billing for water delivery businesses.',about:'Manage orders by route, track bottles and deliveries, and create monthly bills with less manual work.',problem:'Orders by route, bottle counts, deliveries and monthly bills took too much manual work.',stack:['Next.js','React','PostgreSQL'],deliver:['Route orders','Delivery tracking','Billing'],hue:195,metric:'Clear routes'},
 {name:'Sidcup Family Golf',slug:'sidcup-family-golf',cat:'Booking Website',desc:'A fun booking and membership website for a family golf venue.',about:'Families can book tee times, buy memberships and see events on a friendly, lively website.',problem:'Families needed a friendly way to book tee times, buy memberships and see events online.',stack:['Next.js','TypeScript','Tailwind'],deliver:['Bookings','Memberships','Events'],hue:120,metric:'Book in minutes'},
 {name:'Equilibrium',slug:'equilibrium',cat:'Wellness Studio Software',desc:'Classes, schedules and members for a wellness studio.',about:'Manage class times, teachers, member plans and payments for a wellness studio.',problem:'Class times, teachers, member plans and payments needed one simple daily system.',stack:['React','Supabase','Tailwind'],deliver:['Schedules','Members','Payments'],hue:170,metric:'Easy daily work'},
]
projects.forEach(p=>Object.assign(p,imagesFor(p.slug)))
export const team=[
 {name:'Hasan Raza',photo:`${import.meta.env.BASE_URL}hasan.webp`,role:'Co-Founder & Lead Software Engineer',initials:'HR',bio:'Hasan leads product work at SparkPair. He turns hard business needs into clean, fast products that teams find easy to use.',expertise:['Product development','Full-stack software','UI/UX systems','AI automation'],achievements:['150+ projects delivered with the studio','Built many live software products','Works with clients around the world']},
 {name:'Muhammad Hassan',photo:`${import.meta.env.BASE_URL}hassan_prof.webp`,role:'Co-Founder & Technical Lead',initials:'MH',bio:'Muhammad Hassan leads the technical side at SparkPair. He builds strong systems, connects tools and keeps client software running well every day.',expertise:['System design','Databases & APIs','Cloud and tool connections','Servers and stable systems'],achievements:['Technical lead on studio projects','Expert in tool connections and stable systems','Works with clients around the world']},
]
export const processSteps=[
 {n:'01',t:'Discover',d:'We first learn about your users, goals and limits. Then we plan the right product.'},
 {n:'02',t:'Design',d:'We design clear screens and user flows, and we show them to you early.'},
 {n:'03',t:'Build',d:'You see real progress every week. Working software, not long reports.'},
 {n:'04',t:'Launch',d:'We launch the product, move your data, train your team and help you go live.'},
 {n:'05',t:'Grow',d:'We check results, fix slow points and add automation step by step.'},
]

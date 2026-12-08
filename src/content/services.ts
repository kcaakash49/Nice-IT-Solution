import { Camera, Code2, Database, Network, Server, Smartphone } from "lucide-react";

export const itServices = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Make it easy for customers to find you, understand your offer, and get in touch.",
    details: "Build a new business website, refresh an existing one, or plan a web application around a workflow your team already uses. We can discuss the pages, forms and integrations the first release actually needs.",
    deliverables: ["Mobile-friendly design and page templates", "Inquiry forms and integrations scoped to the project", "A handover plan for content and updates"],
    fit: "New business websites, redesigns and internal web applications",
    brief: "Share your current site if you have one, who it needs to serve, and the action visitors should take.",
    icon: Code2,
  },
  {
    id: "android-development",
    title: "Android App Development",
    description: "Turn a recurring customer task or staff workflow into an Android app.",
    details: "We help define the primary user journeys, what information the app needs to store, and how it should connect to existing systems. That scope helps identify which features belong in the first release.",
    deliverables: ["Screen flows and priorities for the first release", "Android development and device testing", "Release and update planning"],
    fit: "Customer-facing services, field teams and internal workflows",
    brief: "Describe who will use the app, which steps they need to complete, and which systems it needs to connect to.",
    icon: Smartphone,
  },
  {
    id: "web-hosting",
    title: "Web Hosting",
    description: "Get your website, application or API online with a clear plan for ongoing operation.",
    details: "We can review the requirements of your site and map out hosting, domain and DNS setup, backups, and migration. For an existing site, we can discuss timing and dependencies before a move.",
    deliverables: ["Hosting and deployment requirements", "Domain, DNS and HTTPS setup planning", "Backup and migration options"],
    fit: "New launches, hosting migrations and growing business sites",
    brief: "Tell us what is running today, where it is hosted, and whether the move has a deadline.",
    icon: Server,
  },
  {
    id: "ip-camera-installation",
    title: "IP Camera Installation",
    description: "Plan camera coverage, recording and viewing around how the property is used.",
    details: "Start with the areas that need coverage. We can discuss camera positions, cabling and power, recording retention, and how authorized users will view footage.",
    deliverables: ["Site coverage and camera placement planning", "Cabling, power and recorder requirements", "Configuration and viewing handover"],
    fit: "Shops, offices, homes and business premises",
    brief: "Share the property type, areas you want covered, and whether you already have cameras or cabling.",
    icon: Camera,
  },
  {
    id: "networking-it-support",
    title: "Networking & IT Support",
    description: "Give your team dependable Wi-Fi, wired connections and a plan for day-to-day support.",
    details: "We can review your equipment, help identify recurring connectivity problems, and discuss an upgrade or support plan. For a new site, we can plan Wi-Fi access points, switching and connectivity around the layout.",
    deliverables: ["Review of equipment and coverage needs", "Wired and wireless network planning", "Options for setup, monitoring and ongoing support"],
    fit: "New offices, multi-room sites and teams with recurring connectivity problems",
    brief: "Tell us the site location, approximate number of users and devices, and which issues you see most often.",
    icon: Network,
  },
  {
    id: "database-management",
    title: "Database Management",
    description: "Organize the data your systems depend on and plan for recovery when something goes wrong.",
    details: "We can discuss a new database, review an existing application’s data setup, or plan a migration. The first conversation covers the application, data growth, reporting needs and backup expectations.",
    deliverables: ["Database setup or review of the current structure", "Performance and migration planning", "Backup routines and recovery requirements"],
    fit: "Business applications, internal reporting and systems preparing for a migration",
    brief: "Share the application, database type if known, and the issue or outcome you want to address.",
    icon: Database,
  },
];

export const itProcess = [
  { title: "Understand the problem", body: "We ask what is working today, what needs to change, who uses the system and any timing or budget constraints." },
  { title: "Agree on the scope", body: "We outline deliverables, dependencies, and what your team needs to provide before work can begin." },
  { title: "Build and check", body: "We use the agreed requirements to implement the work and review the main workflows with you." },
  { title: "Hand over and plan support", body: "We review how your team will operate the solution and agree who will handle updates or ongoing support." },
];

export const itQuestions = [
  { question: "Can you work with a site or system we already have?", answer: "Yes. Share a link or a summary of what you use and the problem you’re trying to solve. An initial review helps determine whether an update, integration or replacement fits the project." },
  { question: "Can I ask about more than one IT service?", answer: "Yes. If you need a website and hosting, or IP cameras and a network upgrade, describe both in one inquiry so we can discuss how the work fits together." },
  { question: "What affects the timeline and cost?", answer: "Scope, access to existing systems, third-party integrations, hardware requirements and the availability of content all affect timing and cost. Include a deadline if you have one." },
  { question: "Can we discuss support after a launch or installation?", answer: "Yes. Let us know whether you need occasional help or regular support so we can discuss responsibilities, maintenance and the best way to contact us." },
];

export const fiberStages = [
  { title: "Headend", body: "Identify the OLT platform, uplinks, rack space and the optical modules needed for the access network.", category: "Active equipment" },
  { title: "Distribution", body: "Plan the feeder and distribution cables, splitter ratios, patching and closures around the network layout.", category: "Distribution & enclosures" },
  { title: "Subscriber drop", body: "Choose the drop cable, mountings, connector polish and ONT or ONU for the final connection.", category: "Cables & termination" },
  { title: "Installation & testing", body: "Allow for preparation tools, cleaning supplies, inspection and optical measurements so the crew can check each link.", category: "Tools & testing" },
] as const;

export const fiberQuestions = [
  { question: "Can I send a list for a bulk or project quote?", answer: "Yes. Send your bill of materials, quantities, project location and required delivery date. If an item has a preferred brand or model, include that too." },
  { question: "What details matter for an OLT, ONT or ONU inquiry?", answer: "Include the PON standard, existing OLT model, and the ports or features you need at the customer end. Compatibility should be checked against the equipment and its provisioning requirements before ordering." },
  { question: "What should I share for cables and passive components?", answer: "Include cable length or reel count, fiber count, route or enclosure type, connector type and polish, and any required splitter ratio. Send a photo or existing part number if it helps identify the item." },
  { question: "Are the catalog images the exact products I will receive?", answer: "The images illustrate product families. Ask us to confirm the model, specification, price, availability and lead time for each line item before ordering." },
];

export const fiberQuoteChecklist = [
  "Part numbers or required specifications",
  "Quantities and preferred alternatives",
  "Existing equipment or compatibility requirements",
  "Project location and required date",
];

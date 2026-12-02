// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Farouk Akharume",
  initials: "FA",
  role: "Virtual Assistant",
  tagline: "Virtual Assistant · Appointment Setter · Lead Generation",
  location: "Lagos, Nigeria",
  availability: "Available for Remote Roles • Lagos, Nigeria",
  email: "faroukakharume@gmail.com",
  phone: "+234 915 731 4701",
  whatsappHref: "https://wa.me/2349157314701",
  linkedin: "linkedin.com/in/faroukakharume",
  linkedinHref: "https://www.linkedin.com/in/faroukakharume",
  resume: "/Farouk-Akharume-Resume.pdf",
  summary:
    "Virtual assistant and appointment setter with 6+ years in remote admin support, outbound lead generation and customer service, including work for two US-based marketing firms.",
};

export const nav = [
  { label: "Expertise", href: "#expertise" },
  { label: "Metrics", href: "#metrics" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const highlight = {
  stats: [
    { value: "100+", label: "Calls a day" },
    { value: "91%", label: "CSAT rating" },
  ],
  previously: [
    "A freelance virtual assistant",
    "With a telesales marketing agency",
    "An assistant operations manager at an oil and gas firm",
  ],
};

export const metrics = [
  { value: "5", accent: "+", suffix: " Years", label: "Remote support experience" },
  { value: "100", accent: "+", suffix: "", label: "Outbound calls a day" },
  { value: "22", accent: "%", suffix: "", label: "Cut in project consumable usage" },
  { value: "91", accent: "%", suffix: "", label: "Customer satisfaction rate" },
];

export const competencies = [
  {
    tag: "01 / Admin Support",
    title: "Inbox, Calendar & Reporting",
    body: "Email and calendar management, data entry, research, Excel trackers for inventory, logistics and finances, plus documents and presentations in Office and Google Workspace.",
    tone: "cobalt",
    icon: "calendar",
  },
  {
    tag: "02 / Sales Support",
    title: "Lead Generation & Appointment Setting",
    body: "B2B prospect lists in Apollo and GoHighLevel, cold calling, cold email outreach, lead qualification and follow-up that turns into booked sales appointments.",
    tone: "sand",
    icon: "headset",
  },
  {
    tag: "03 / Customer & Marketing",
    title: "Customer Care & Social Media",
    body: "Inbound and outbound calls, complaint resolution and clean customer records, plus social media management and on-brand graphics in Canva.",
    tone: "espresso",
    icon: "heart",
  },
] as const;

export const experience = [
  {
    dates: "Nov 2025 — Apr 2026",
    title: "Virtual Assistant / Business Development Officer",
    company: "Kiamina Accounting Services, Port Harcourt",
    body: "Qualified B2B prospects into a sales pipeline, ran cold email campaigns, grew the firm's social media with on-brand Canva graphics, used ChatGPT, Claude and HeyGen to speed up content, and set up appointment booking that cut scheduling conflicts.",
  },
  {
    dates: "Oct 2024 — Mar 2025",
    title: "Assistant Operations Manager",
    company: "Kegoz Oilsystem Limited, Lagos",
    body: "Oversaw operational reports and staff tasks, built Excel trackers for inventory and logistics, introduced a consumables system that cut usage by 22%, and saved thousands on wages through attendance and daily-rate analysis.",
  },
  {
    dates: "Aug 2024 — Jan 2025",
    title: "Appointment Setter (Remote)",
    company: "Reborn Marketing, California, US",
    body: "Made 100+ outbound calls a day over VoIP, beating the daily target by 25%, and booked and rescheduled sales appointments around client availability.",
  },
  {
    dates: "May 2022 — May 2024",
    title: "Virtual Assistant (Freelance, Remote)",
    company: "Self-employed, Lagos",
    body: "Ran client inboxes with a filing system that cut clutter by 83%, managed calendars, and built Excel financial reports that supported cost reductions.",
  },
  {
    dates: "Sep 2021 — Mar 2022",
    title: "Lead Generator / Appointment Setter (Remote)",
    company: "The Maynard Group, California, US",
    body: "Built lead lists in Apollo and GoHighLevel, made 90+ cold calls a day, beat monthly targets and closed 4 deals in one month.",
  },
  {
    dates: "Oct 2019 — Dec 2021",
    title: "Customer Service Representative",
    company: "Sytiamo Technology Limited, Lagos",
    body: "Handled 60+ customer calls a day, resolved complaints and beat the satisfaction KPI with a 91% rating.",
  },
];

export const education = {
  degree: "BEng, Electrical/Electronic Engineering",
  school: "University of Benin, Benin City",
  tools: "Monday.com · Zoho CRM · GoHighLevel · Apollo · Excel · Google Workspace · Canva · ChatGPT · Claude · HeyGen · VoIP",
};

export const ticker = [
  { text: "Admin Support", italic: false },
  { text: "Appointment Setting", italic: true },
  { text: "Lead Generation", italic: false },
  { text: "Cold Calling", italic: true },
  { text: "Inbox & Calendar", italic: false },
  { text: "CRM Management", italic: true },
  { text: "Customer Care", italic: false },
];

export const stickers = [
  { label: "Appointments", tone: "red", pos: "s1" },
  { label: "Available", tone: "sand", pos: "s2" },
  { label: "Remote", tone: "tint", pos: "s3" },
] as const;

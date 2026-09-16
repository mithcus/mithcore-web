import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Mithcore — Digital Products & Software",
    description: "Mithcore designs and builds useful software: consumer products, B2B SaaS, mobile applications, and our own digital products. Meet Arcveni, coming soon.",
    socialAlt: "Mithcore — Useful software. Thoughtfully built. Consumer, B2B SaaS, Mobile.",
  },
  nav: { products: "Products", work: "Work", expertise: "Expertise", about: "About", contact: "Let’s talk", openMenu: "Open menu", closeMenu: "Close menu", label: "Main navigation", language: "Select language", home: "Mithcore home", skip: "Skip to content" },
  hero: {
    eyebrow: "INDEPENDENT PRODUCT ENGINEERING",
    lineOne: "Useful software.", lineTwo: "Thoughtfully built.",
    description: "We turn ideas into digital products. From consumer apps to business platforms, we bring product, design, and engineering together.",
    primary: "Explore our products", secondary: "Start a project",
    disciplines: ["Consumer", "B2B SaaS", "Mobile"],
    visualLabel: "THE MITHCORE APPROACH", visualCaption: "Distinct disciplines. One shared core.",
  },
  products: { label: "01 / PRODUCTS", title: "Ideas we believe in.\nProducts we make our own.", description: "We build for our partners. And for the problems we see ourselves.", ownProduct: "A MITHCORE PRODUCT", comingSoon: "Coming soon", development: "Currently in development", concept: "Interface concept · Illustrative data", detail: "A closer look", less: "Close preview" },
  work: { label: "02 / WHAT WE BUILD", title: "Different products.\nThe same care.", description: "From a first idea to everyday use, we build software around the people who need it.", concept: "CAPABILITY EXPLORATION", platform: "Platform", technology: "Technology", caseStudy: "View case study" },
  expertise: {
    label: "03 / EXPERTISE", title: "Built around real needs.",
    areas: [
      { title: "Consumer products", description: "Useful, intuitive experiences that earn a place in everyday life.", icon: "consumer" },
      { title: "B2B SaaS", description: "Clear, capable software that makes complex business workflows feel simple.", icon: "business" },
      { title: "Mobile", description: "Thoughtful applications that feel at home in the palm of your hand.", icon: "mobile" },
    ],
    capabilitiesLabel: "FROM THE INTERFACE TO THE INFRASTRUCTURE",
    capabilities: ["Product strategy", "UX / UI design", "Web applications", "Mobile development", "Backend systems", "Integrations"],
  },
  process: { label: "04 / HOW WE BUILD", title: "Clarity at every step.", steps: [
    { title: "Understand", description: "Start with the problem. Ask better questions." },
    { title: "Design", description: "Find the simplest solution worth building." },
    { title: "Build", description: "Make it work. Make it reliable." },
    { title: "Improve", description: "Learn from real use. Refine what matters." },
  ] },
  about: { label: "05 / ABOUT MITHCORE", title: "Good software comes\nfrom thinking it through.", description: "Mithcore is a software company working at the intersection of product, design, and engineering. We take ideas from the first question to a working product — building our own software and helping others build theirs.", principles: ["Purpose before features.", "Clarity before complexity.", "Quality in the details."], disciplines: ["Product", "Design", "Engineering"] },
  contact: { label: "LET’S MAKE SOMETHING USEFUL", lineOne: "A product in mind?", lineTwo: "Let’s build it.", description: "A new idea, a complex problem, or a product ready for its next chapter. It starts with a conversation.", email: "Start a conversation", unavailable: "Our public contact channel will be available here soon.", socials: "Find Mithcore", subject: "Let’s talk about a product" },
  footer: { descriptor: "Consumer · B2B SaaS · Mobile", rights: "All rights reserved.", privacy: "Privacy", back: "Back to top" },
  mockup: {
    label: "Arcveni business overview interface concept with illustrative figures", workspace: "My workspace", nav: ["Overview", "Sales", "Inventory", "Customers"], greeting: "A little clarity for your day.", overview: "Business overview", date: "September 2026", sales: "Total sales", expenses: "Expenses", cash: "Cash balance", chart: "Cash flow", chartDescription: "Illustrative six-month cash flow chart, with income gradually increasing.", months: ["Apr", "May", "Jun", "Jul", "Aug", "Sep"], transactions: "Recent activity", columns: ["Transaction", "Amount", "Status"], rows: [
      { name: "Invoice #1042", type: "Sales invoice", amount: "₺12,450", status: "Paid" },
      { name: "Office supplies", type: "Business expense", amount: "₺2,180", status: "Recorded" },
      { name: "Invoice #1041", type: "Sales invoice", amount: "₺8,750", status: "Pending" },
    ], totalSales: "Income", settings: "Settings", sample: "SAMPLE WORKSPACE",
  },
  privacy: { title: "Privacy", intro: "A simple website, with a straightforward approach to privacy.", blocks: [
    { title: "Website data", text: "This website does not include analytics, advertising trackers, or a contact form. It does not set application cookies or store personal information in your browser. Fonts and visual assets are served with the website." },
    { title: "Hosting", text: "The hosting provider may process technical request information, such as IP addresses and browser details, to serve and secure the website. A private preview may also require authentication managed by the hosting provider." },
    { title: "Contact and external links", text: "If you choose to contact Mithcore by email, your email service processes the message. Any enabled social links lead to external services with their own privacy policies." },
  ] },
  notFound: { title: "This page isn’t here.", description: "Let’s get you back to something useful.", back: "Back to Mithcore" },
};

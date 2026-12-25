import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "MITHCORE — Digital Products & Software",
    description: "MITHCORE designs and builds useful software: consumer products, B2B SaaS, mobile applications, and our own digital products. Meet Arcveni, coming soon.",
    socialAlt: "MITHCORE — Useful software. Thoughtfully built. Consumer, B2B SaaS, Mobile.",
  },
  nav: { products: "Products", references: "Selected work", expertise: "Expertise", about: "About", contact: "Let’s talk", openMenu: "Open menu", closeMenu: "Close menu", label: "Main navigation", footerLabel: "Footer navigation", languageNames: { en: "English", tr: "Turkish" }, language: "Select language", home: "MITHCORE home", skip: "Skip to content" },
  hero: {
    eyebrow: "PRODUCTS · DESIGN · ENGINEERING",
    lineOne: "Useful software.", lineTwo: "Thoughtfully built.",
    description: "We turn ideas into digital products. From consumer apps to business platforms, we bring product, design, and engineering together.",
    primary: "Explore our products", secondary: "Start a project",
    disciplines: ["Consumer", "B2B SaaS", "Mobile"],
    visualCaption: "Distinct disciplines. One shared core.",
  },
  products: { label: "PRODUCTS", title: "Ideas we believe in.\nProducts we make our own.", description: "We build for our partners — and for problems worth solving ourselves.", ownProduct: "MITHCORE PRODUCT", concept: "Development preview · Sample data", detail: "A closer look" },
  reference: {
    category: "B2B e-commerce",
    description: "Deniz Bebe is a wholesale platform for stores that sell baby and children’s clothing. Approved buyers can check what each pack contains, see wholesale prices and place orders online.",
    previewAlt: "The Deniz Bebe homepage showing the new season collection and product categories",
  },
  expertise: {
    label: "WHAT WE BUILD", title: "Three areas.\nOne product mindset.", description: "Product thinking, considered interfaces, and solid engineering — wherever the software lives.",
    areas: [
      { title: "Consumer products", description: "Useful digital products designed around everyday problems." },
      { title: "B2B SaaS", description: "Focused business software that makes complex workflows easier to manage." },
      { title: "Mobile apps", description: "Purpose-built mobile experiences with clear, intentional interactions." },
    ],
    capabilitiesLabel: "From interface to infrastructure",
    capabilities: ["Product strategy", "UX / UI design", "Web applications", "Mobile development", "Backend systems", "Integrations"],
  },
  process: { label: "HOW WE BUILD", title: "Clarity at every step.", steps: [
    { title: "Understand", description: "Start with the problem. Ask better questions." },
    { title: "Design", description: "Find the simplest solution worth building." },
    { title: "Build", description: "Make it work. Make it reliable." },
    { title: "Improve", description: "Learn from real use. Refine what matters." },
  ] },
  about: { label: "ABOUT MITHCORE", title: "Good software comes\nfrom thinking it through.", description: "MITHCORE is a software company working at the intersection of product, design, and engineering. We take ideas from the first question to a working product — building our own software and helping others build theirs.", principles: ["Purpose before features.", "Clarity before complexity.", "Quality in the details."], disciplines: ["Product", "Design", "Engineering"] },
  contact: { label: "LET’S MAKE SOMETHING USEFUL", lineOne: "A product in mind?", lineTwo: "Let’s build it.", description: "A new idea, a complex problem, or a product ready for its next chapter. It starts with a conversation.", email: "Start a conversation", socials: "Find MITHCORE", subject: "Let’s talk about a product" },
  footer: { descriptor: "Consumer · B2B SaaS · Mobile", rights: "All rights reserved.", privacy: "Privacy", back: "Back to top" },
  mockup: {
    label: "Arcveni business overview development preview with sample data", workspace: "My workspace", nav: ["Overview", "Sales", "Products", "Inventory", "Customers"], greeting: "Everyday operations, at a glance.", overview: "Business overview", date: "September 2026", sales: "Total sales", expenses: "Expenses", cash: "Cash balance", chart: "Cash flow", ticks: ["80k", "40k", "0"], months: ["Apr", "May", "Jun", "Jul", "Aug", "Sep"], inventory: "Inventory", stockStatus: "Low-stock products to review", transactions: "Recent transactions", columns: ["Transaction", "Amount", "Status"], rows: [
      { name: "Invoice #1042", type: "Sales invoice", amount: 12450, status: "Paid" },
      { name: "Office supplies", type: "Business expense", amount: 2180, status: "Recorded" },
      { name: "Invoice #1041", type: "Sales invoice", amount: 8750, status: "Pending" },
    ], totalSales: "Income", settings: "Settings", sample: "SAMPLE WORKSPACE",
  },
  privacy: { title: "Privacy", intro: "A simple website, with a straightforward approach to privacy.", blocks: [
    { title: "Website data", text: "This website does not include analytics, advertising trackers, or a contact form. It does not set application cookies or store personal information in your browser. Fonts and visual assets are served with the website." },
    { title: "Hosting", text: "The hosting provider may process technical request information, such as IP addresses and browser details, to serve and secure the website. A private preview may also require authentication managed by the hosting provider." },
    { title: "Contact and external links", text: "If you choose to contact MITHCORE by email, your email service processes the message. Links to featured projects and social media lead to sites with their own privacy policies." },
  ] },
  notFound: { title: "This page isn’t here.", description: "Let’s get you back to something useful.", back: "Back to MITHCORE" },
};

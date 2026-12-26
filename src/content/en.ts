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
    description: "We design, build and launch web and mobile apps for businesses and consumers.",
    primary: "View our work", secondary: "Get in touch",
  },
  products: {
    label: "Our products", ownProduct: "MITHCORE product", concept: "Development preview · Sample data",
    detail: "Show details", collapse: "Hide details",
  },
  reference: {
    category: "B2B e-commerce",
    description: "Deniz Bebe is a wholesale platform for stores that sell baby and children’s clothing. Approved buyers can check what each pack contains, see wholesale prices and place orders online.",
    newTab: "Opens in a new tab",
    previewAlt: "The Deniz Bebe homepage showing the new season collection and product categories",
  },
  expertise: {
    label: "EXPERTISE", title: "What we build",
    areas: [
      { icon: "web", title: "Consumer products", description: "Everyday web apps that help people find, compare and choose what they need." },
      { icon: "business", title: "B2B SaaS", description: "Platforms where buyers place orders and teams track sales and inventory." },
      { icon: "mobile", title: "Mobile apps", description: "Apps built around tasks people need to complete on the go, from quick searches to order tracking." },
    ],
    capabilitiesLabel: "Our capabilities",
    capabilities: ["Product strategy", "UX / UI design", "Web applications", "Mobile development", "Backend systems", "Integrations"],
  },
  process: { label: "OUR PROCESS", title: "From idea to launch and beyond", steps: [
    { title: "Understand", description: "We identify who will use the product and what problem we need to solve." },
    { title: "Design", description: "We map out each step users take and design the screens they’ll see." },
    { title: "Build", description: "We develop the interface and the systems behind it, test them and launch." },
    { title: "Improve", description: "Feedback from real users helps us decide what goes into the next release." },
  ] },
  about: { label: "ABOUT MITHCORE", title: "Good software comes\nfrom thinking it through.", description: "At MITHCORE, design and engineering work together from the start. We develop our own software and help our partners bring their products to life.", principles: ["Purpose before features.", "Clarity before complexity.", "Quality in the details."], disciplines: ["Product", "Design", "Engineering"] },
  contact: {
    label: "CONTACT", lineOne: "A product in mind?", lineTwo: "Let’s build it.",
    description: "Tell us what you want to build and who it’s for. We’ll work out the first step together.",
    email: "Send an email", copy: "Copy email address", copied: "Address copied", copyFailed: "Couldn’t copy. You can select and copy the address.",
    socials: "Find MITHCORE", subject: "Let’s talk about a product",
  },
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

// Set only verified public company details. Null values never render fake links.
export const siteConfig = {
  name: "Mithcore",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mithcore-product-company.spry-crow-9008.chatgpt.site",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
    github: process.env.NEXT_PUBLIC_GITHUB_URL || null,
  },
};

export const socialLinks = [
  { name: "LinkedIn", url: siteConfig.contact.linkedin },
  { name: "GitHub", url: siteConfig.contact.github },
].filter((link): link is { name: string; url: string } => Boolean(link.url));

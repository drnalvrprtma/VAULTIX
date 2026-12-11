export const siteConfig = {
  fallbackName: "VAULTIX",
  fallbackTagline: "Your Privacy. Your Control.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Overview", href: "#overview" },
    { label: "Features", href: "#features" },
    { label: "What's New", href: "#whats-new" },
    { label: "Download", href: "#download" },
    { label: "About Developer", href: "#developer" },
  ],
  changelogCategories: ["NEW FEATURE", "IMPROVEMENT", "BUG FIX", "SECURITY"] as const,
  downloadStatuses: [
    { value: "coming_soon", label: "Coming Soon" },
    { value: "available", label: "Available" },
    { value: "maintenance", label: "Maintenance" },
  ] as const,
};

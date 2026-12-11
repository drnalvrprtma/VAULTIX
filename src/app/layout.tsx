import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

const LOGO_URL = "https://files.catbox.moe/x0vb8e.png";

export const metadata: Metadata = {
  icons: { icon: [{ url: LOGO_URL, type: "image/png" }], shortcut: LOGO_URL, apple: LOGO_URL },
  metadataBase: new URL(siteConfig.url),
  title: { default: "VAULTIX - Your Privacy. Your Control.", template: "%s | VAULTIX" },
};

export const viewport: Viewport = { themeColor: "#05060B", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <div className="ambient-light" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

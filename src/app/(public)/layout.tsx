import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPublicData } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicData();
  const title = `${settings.app_name} - ${settings.tagline}`;
  return {
    title: { absolute: title },
    description: settings.description,
    openGraph: { title, description: settings.description, type: "website", images: [{ url: settings.hero_image_url }] },
    twitter: { card: "summary_large_image", title, description: settings.description, images: [settings.hero_image_url] },
  };
}

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getPublicData();
  return (
    <>
      <a href="#features" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2">Skip to content</a>
      <Navbar appName={settings.app_name} />
      <main>{children}</main>
      <Footer appName={settings.app_name} developerName={settings.developer_name} developerUrl={settings.developer_url} />
    </>
  );
}

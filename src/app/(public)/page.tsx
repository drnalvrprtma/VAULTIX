import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ChangelogSection from "@/components/sections/ChangelogSection";
import DownloadSection from "@/components/sections/DownloadSection";
import DeveloperSection from "@/components/sections/DeveloperSection";
import { getPublicData } from "@/lib/public-data";

export default async function HomePage() {
  const { settings, download, changelogs, features } = await getPublicData();
  return (
    <>
      <HeroSection settings={settings} />
      <FeaturesSection features={features} />
      <ChangelogSection changelogs={changelogs} />
      <DownloadSection settings={settings} download={download} />
      <DeveloperSection settings={settings} />
    </>
  );
}

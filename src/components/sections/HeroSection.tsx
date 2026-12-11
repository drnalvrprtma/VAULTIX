import { ArrowRight, Download, EyeOff, HardDrive, LockKeyhole } from "lucide-react";
import Container from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import type { SiteSettings } from "@/types/settings";

function Callout({ icon: Ico, title, text, align }: { icon: typeof LockKeyhole; title: string; text: string; align: "left" | "right" }) {
  return (
    <div className={`max-w-[14rem] space-y-1.5 ${align === "right" ? "lg:text-right" : ""}`}>
      <p className={`flex items-center gap-2 text-xl font-semibold ${align === "right" ? "lg:flex-row-reverse" : ""}`}>
        <Ico className="size-5" aria-hidden="true" />
        {title}
      </p>
      <p className="text-sm leading-relaxed text-white">{text}</p>
    </div>
  );
}

export default function HeroSection({ settings }: { settings: SiteSettings }) {
  return (
    <section id="overview" className="relative overflow-hidden pt-28 sm:pt-32">
      <Container className="flex flex-col items-center text-center">
        <p className="font-tech inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[10px] uppercase text-white">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Version {settings.version}
        </p>

        <h1 className="font-tech mt-7 text-5xl leading-[1.05] tracking-[0.06em] sm:text-7xl lg:text-8xl">{settings.app_name}</h1>
        <p className="mt-4 text-2xl font-medium sm:text-4xl">{settings.tagline}</p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white">{settings.description}</p>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[{ i: LockKeyhole, l: "Encrypted Storage" }, { i: HardDrive, l: "Offline First" }, { i: EyeOff, l: "Privacy Focused" }].map(({ i: Ico, l }) => (
            <li key={l} className="flex items-center gap-2 text-sm"><Ico className="size-4" aria-hidden="true" />{l}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#download" variant="light"><Download className="size-4" aria-hidden="true" />Download {settings.app_name}</ButtonLink>
          <ButtonLink href="#features" variant="outline">Explore Features<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
        </div>
      </Container>

      {/* Product stage: glowing orb, product image, side callouts */}
      <Container className="relative mt-14 pb-10 sm:mt-20">
        <div className="relative mx-auto max-w-3xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.55)_0%,rgba(2,148,218,0.55)_32%,rgba(2,148,218,0.12)_62%,transparent_72%)] blur-[28px]" aria-hidden="true" />
          <div className="animate-float relative">
            {/* External URL managed from the admin dashboard, so a plain <img> is used on purpose. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={settings.hero_image_url} alt={`${settings.app_name} application preview`} width={900} height={900} fetchPriority="high" className="mx-auto h-auto max-h-[70dvh] w-full object-contain" />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:-bottom-2 lg:mt-0 lg:flex lg:justify-between lg:px-0">
            <div className="lg:-translate-x-[100%]"><Callout icon={LockKeyhole} align="left" title="Encrypted Storage" text="Melindungi informasi pribadi dengan sistem enkripsi." /></div>
            <div className="justify-self-end lg:translate-x-[100%]"><Callout icon={HardDrive} align="right" title="Offline First" text="Data dapat disimpan secara lokal tanpa koneksi internet." /></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

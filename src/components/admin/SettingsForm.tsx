"use client";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import ActionForm from "./ActionForm";
import Card from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";
import { saveSettingsAction } from "@/app/admin/_actions/content";
import type { SiteSettings } from "@/types/settings";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [hero, setHero] = useState(settings.hero_image_url);
  const [broken, setBroken] = useState(false);
  return (
    <ActionForm action={saveSettingsAction}>
      <input type="hidden" name="id" value={settings.id} />
      <Card className="space-y-4 p-6">
        <h2 className="font-tech text-[10px] uppercase text-white">Application</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="App name" name="app_name" defaultValue={settings.app_name} required />
          <Input label="Tagline" name="tagline" defaultValue={settings.tagline} required />
          <Input label="Version" name="version" defaultValue={settings.version} required />
          <Input label="Release date" name="release_date" type="date" defaultValue={settings.release_date ?? ""} />
        </div>
        <Textarea label="Description" name="description" defaultValue={settings.description} />
      </Card>

      <Card className="space-y-4 p-6">
        <h2 className="font-tech text-[10px] uppercase text-white">Hero image</h2>
        <Input label="Image URL" name="hero_image_url" type="url" value={hero} onChange={(e) => { setHero(e.target.value); setBroken(false); }} required hint="Gunakan URL gambar eksternal (https)." />
        <div className="grid h-56 place-items-center overflow-hidden rounded-xl border border-line bg-black/30">
          {hero && !broken ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={hero} alt="Hero preview" className="max-h-full max-w-full object-contain" onError={() => setBroken(true)} />
          ) : (
            <span className="flex items-center gap-2 text-xs text-white"><ImageOff className="size-4" aria-hidden="true" />Gambar tidak dapat dimuat</span>
          )}
        </div>
      </Card>

      <Card className="space-y-4 p-6">
        <h2 className="font-tech text-[10px] uppercase text-white">Developer</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" name="developer_name" defaultValue={settings.developer_name} required />
          <Input label="Website" name="developer_url" type="url" defaultValue={settings.developer_url} required />
        </div>
      </Card>
    </ActionForm>
  );
}

import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="space-y-5">
        <p className="font-tech text-5xl text-white">404</p>
        <p className="text-sm text-white">Halaman tidak ditemukan.</p>
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </div>
  );
}

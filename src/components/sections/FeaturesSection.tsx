import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/icons";
import type { Feature } from "@/types/database.types";

export default function FeaturesSection({ features }: { features: Feature[] }) {
  return (
    <section id="features" className="py-24">
      <Container>
        <Reveal className="mb-12 max-w-2xl space-y-3">
          <p className="font-tech text-[10px] uppercase text-white">Features</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Dirancang untuk privasi dan kendali penuh.</h2>
        </Reveal>

        {features.length === 0 ? (
          <Card className="p-10 text-center text-sm text-white">Belum ada fitur yang ditampilkan.</Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.id} delay={(i % 3) * 80}>
                <Card className="group h-full p-6 transition duration-300 hover:-translate-y-1 border-white hover:bg-white/5">
                  <span className="mb-5 grid size-11 place-items-center rounded-xl border border-line bg-white/4 text-white transition-colors group-hover:border-accent/60 group-hover:text-white">
                    <Icon name={f.icon} className="size-5" />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-white">{f.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

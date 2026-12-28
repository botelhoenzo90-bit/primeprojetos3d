import { Printer, Layers } from "lucide-react";

const printers = ["Creality", "Elegoo", "Prusa", "Anycubic", "FLSUN", "Artillery", "Bambu Lab", "Kingroon", "FlashForge"];
const slicers = ["PrusaSlicer", "Bambu Studio", "OrcaSlicer", "Creality Print", "ChiTuBox", "Simplify3D", "Cura"];

const CompatibilityCarousel = ({ title, items, icon: Icon, duration }: { title: string; items: string[]; icon: typeof Printer; duration: string }) => (
  <div className="min-w-0 w-full">
    <h2 className="mb-3 px-4 text-center text-[10px] sm:text-xs font-extrabold tracking-[0.14em] text-muted-foreground">
      {title}
    </h2>
    <div className="compatibility-marquee w-full overflow-hidden" aria-label={title}>
      <div className="compatibility-marquee-track flex w-max" style={{ animationDuration: duration }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} aria-hidden={copy > 0} className="flex shrink-0 gap-3 pr-3">
            {items.map((name) => (
              <div key={name} className="flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-center text-xs font-extrabold leading-tight text-green-title sm:text-sm">
                <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                {name}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const CompatibilitySection = () => (
  <section className="bg-white py-7 md:py-9 text-green-title overflow-hidden" aria-label="Compatibilidade">
    <div className="mx-auto w-full max-w-5xl">
      <style>{`
        @keyframes compatibility-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-25%); }
        }
        .compatibility-marquee-track {
          animation-name: compatibility-marquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .compatibility-marquee-track { animation-play-state: paused; }
        }
      `}</style>
      <div className="space-y-5">
        <CompatibilityCarousel title="FUNCIONA NA SUA IMPRESSORA" items={printers} icon={Printer} duration="26s" />
        <CompatibilityCarousel title="E ABRE NO FATIADOR QUE VOCÊ JÁ USA" items={slicers} icon={Layers} duration="23s" />
      </div>
      <p className="mx-auto mt-4 max-w-lg px-4 text-center text-[10px] sm:text-xs leading-relaxed text-muted-foreground">Ajuste o modelo no fatiador conforme sua impressora, material e configurações de impressão.</p>
    </div>
  </section>
);

export default CompatibilitySection;

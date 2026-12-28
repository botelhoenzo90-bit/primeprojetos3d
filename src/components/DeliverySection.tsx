import { Download, Printer, Gift, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";

const items = [
  { icon: Download, title: "1. Baixe os arquivos STL" },
  { icon: Printer, title: "2. Imprima na sua impressora 3D" },
  { icon: Gift, title: "3. Use, presenteie ou venda" },
];

const DeliverySection = () => (
  <section className="bg-sage-light px-4 py-10 md:py-14 text-center" aria-label="Como funciona">
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-7 text-2xl md:text-3xl font-black text-green-title">COMO <span className="text-heading-highlight">FUNCIONA?</span></h2>
      <div className="grid grid-cols-3 gap-3 md:gap-8">
        {items.map(({ icon: Icon, title }) => (
          <div key={title} className="flex flex-col items-center">
            <div className="mb-3 flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md"><Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" /></div>
            <h3 className="text-[11px] sm:text-sm md:text-base font-extrabold leading-snug text-green-title">{title}</h3>
          </div>
        ))}
      </div>
      <Button asChild className="prime-cta mt-7 h-auto w-full max-w-md whitespace-normal rounded-lg bg-cta px-5 py-4 text-sm md:text-base font-black text-primary-foreground hover:bg-cta-hover"><a href="#oferta">QUERO MEU ACESSO AGORA</a></Button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] md:text-xs text-muted-foreground"><LockKeyhole className="h-3 w-3" aria-hidden="true" /> Acesso imediato · 100% seguro</p>
      <p className="mx-auto mt-3 max-w-md text-[10px] md:text-xs leading-relaxed text-muted-foreground">Acesso após a confirmação do pagamento. Para vender peças, confira os direitos de uso de cada arquivo.</p>
    </div>
  </section>
);

export default DeliverySection;

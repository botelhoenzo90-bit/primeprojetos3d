import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import garantiaSelo from "@/assets/garantia-selo.png";

const GuaranteeSection = ({ ctaHref = "#oferta" }: { ctaHref?: string }) => {
  return (
    <section className="py-12 md:py-16 bg-[#EFF7FF]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-1.5 bg-[#DCEBFF] text-black text-[10px] md:text-sm font-black uppercase tracking-wider mb-6 px-4 py-1.5 rounded-full whitespace-nowrap shadow-sm border border-[#BFDBFE]">
            <ShieldCheck className="w-3 h-3 md:w-4 md:h-4 text-[#FF4500]" /> Risco Zero para você
          </span>
          <motion.img
            src={garantiaSelo}
            alt="Selo Garantia 7 Dias"
            className="w-36 h-36 md:w-44 md:h-44 mx-auto mb-6"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          />
          <h2 className="text-3xl md:text-4xl font-extrabold text-green-title mb-4">
            Garantia de <span className="text-heading-highlight">7 dias</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Você tem 7 dias para conhecer a biblioteca, explorar as categorias e avaliar os arquivos incluídos no plano. Se dentro desse prazo você entender que ela não é para você, solicite o reembolso pelas condições da plataforma de pagamento.
          </p>
          <Button asChild className="h-auto whitespace-normal"><a
            href={ctaHref}
            className="prime-cta inline-block w-full md:w-auto bg-cta hover:bg-cta-hover text-primary-foreground font-black text-sm md:text-xl px-12 py-5 rounded-full text-center  transition-all uppercase tracking-wide mb-2 "
          >
            GARANTIR MEU ACESSO COM SEGURANÇA →
          </a></Button>
          <p className="text-xs md:text-sm text-[#064E3B] font-semibold flex items-center justify-center gap-1.5 justify-center">
            🛡️ Garantia de 7 dias · Acesso digital imediato
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GuaranteeSection;

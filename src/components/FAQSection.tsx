import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Qual é a diferença entre o Básico e o Premium?", a: "O Básico custa R$ 10,00 e inclui mais de 50 mil arquivos STL, organizados por categorias. O Premium custa R$ 39,90 e inclui mais de 100 mil arquivos STL e os 19 bônus temáticos mostrados na oferta." },
  { q: "Como recebo meu acesso?", a: "Após a confirmação do pagamento, você recebe as instruções de acesso pelo WhatsApp e e-mail informados na compra. Preencha seus dados corretamente para receber tudo." },
  { q: "Os arquivos funcionam na minha impressora 3D?", a: "Os modelos são arquivos STL. Abra o arquivo no seu fatiador e ajuste tamanho, suportes e configurações para a sua impressora e o material escolhido." },
  { q: "Preciso saber criar modelos em 3D?", a: "Não precisa modelar do zero: os arquivos já estão prontos. Basta escolher um modelo, prepará-lo no fatiador e enviar para a impressora. Conhecimentos básicos de impressão ajudam nesse processo." },
  { q: "É uma assinatura ou pagamento único?", a: "É um pagamento único pelo pacote escolhido, sem mensalidade." },
  { q: "Posso vender as peças que imprimir?", a: "Você pode vender peças de modelos cuja licença permite uso comercial. Verifique a licença de cada arquivo antes de vender; a compra do pacote não substitui a autorização do criador." },
  { q: "Como funciona a garantia de 7 dias?", a: "Você tem 7 dias de garantia. Se precisar solicitar reembolso, faça o pedido pela plataforma de pagamento dentro desse prazo." },
  { q: "Vou receber algo pelos Correios?", a: "Não. Este é um produto digital: você recebe acesso aos arquivos, não uma impressora ou peças físicas." },
];

const FAQSection = () => (
  <section className="py-12 md:py-16 bg-cream">
    <div className="container mx-auto px-4 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
        <div className="flex justify-center mb-5"><span className="inline-flex items-center gap-1.5 bg-[#FFD700] text-black text-[10px] md:text-sm font-black uppercase tracking-wider px-4 py-1.5 rounded-full border border-[#FFD700]"><HelpCircle className="w-4 h-4 text-[#FF4500]" /> TIRE SUAS DÚVIDAS</span></div>
        <h2 className="text-3xl md:text-5xl font-black text-green-title leading-tight mb-3">Tudo o que você precisa <span className="text-heading-highlight">saber antes de acessar</span></h2>
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto">Respostas diretas para você entender o conteúdo, o acesso e as condições da biblioteca.</p>
      </motion.div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl border border-blue-100 px-5 shadow-sm"><AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">{faq.q}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent></AccordionItem>)}
      </Accordion>
      <div className="text-center mt-8 flex flex-col items-center">
        <Button asChild className="h-auto whitespace-normal"><a href="#oferta" className="prime-cta inline-block bg-cta hover:bg-cta-hover text-primary-foreground font-black text-sm md:text-lg px-6 md:px-8 py-4 rounded-full transition-colors mb-2">ESCOLHER MEU PACOTE AGORA</a></Button>
        <p className="text-xs md:text-sm text-green-title font-semibold">🛡️ Garantia de 7 dias · Acesso digital</p>
      </div>
    </div>
  </section>
);

export default FAQSection;

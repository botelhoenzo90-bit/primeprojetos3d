import SectionCTA from "@/components/SectionCTA";
import { motion } from "framer-motion";
const proofs = [
  { image: "USQ9ivu.png", alt: "Exemplo de anúncio de arquivo STL de caneca", title: "Canecas temáticas", tip: "Observe o estilo e a apresentação. Teste uma peça e calcule material e tempo de impressão." },
  { image: "k8NGhmh.png", alt: "Exemplo de anúncio de arquivo STL de porta-copo", title: "Acessórios e utilidades", tip: "Explore ideias úteis para o dia a dia e destaque o que torna a sua peça diferente." },
  { image: "proof_1.webp", alt: "Exemplo de anúncio de luminária impressa em 3D", title: "Decoração e luminárias", tip: "Use boas fotos e mostre a peça no ambiente para ajudar o cliente a visualizar o uso." },
  { image: "proof_2.webp", alt: "Exemplo de anúncio de mascote decorativo", title: "Personagens e colecionáveis", tip: "Explore nichos e temas, sempre conferindo os direitos de uso antes de comercializar." },
];
const VSLSection = () => (
  <section className="py-12 md:py-16 bg-white overflow-hidden">
    <div className="container mx-auto px-4 max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 md:mb-10">
        <span className="inline-flex items-center gap-2 bg-[#FFD700] text-[#17324D] text-xs md:text-sm font-black uppercase tracking-wider mb-4 px-4 py-2 rounded-full">PESQUISA DE MERCADO</span>
        <h2 className="text-2xl md:text-4xl font-black text-[#17324D] leading-tight mb-4">ENCONTRE IDEIAS PARA SEU PRÓXIMO PRODUTO 3D</h2>
        <p className="text-slate-600 text-base md:text-lg max-w-4xl mx-auto leading-relaxed">Veja exemplos anunciados em marketplaces e use essas referências para escolher o que testar. Comece com uma peça, calcule seus custos e valide o interesse dos seus clientes.</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-7">
        {proofs.map((proof, index) => (
          <motion.figure key={proof.image} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F8FC] shadow-lg">
            <img src={`/imagens/pesquisa-mercado/${proof.image}`} alt={proof.alt} loading="lazy" decoding="async" className="block w-full h-auto object-contain" />
            <figcaption className="p-4 text-left">
              <h3 className="text-base font-black text-green-title mb-1">{proof.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{proof.tip}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground mb-4">Os anúncios são referências de apresentação, não comprovantes de vendas ou garantia de ganhos.</p>
      <div className="text-center"><p className="market-steps inline-block rounded-full border border-blue-200 bg-blue-50 px-5 py-3 text-base md:text-2xl font-black text-[#17324D] shadow-sm"><span className="text-blue-700">Descubra ideias de produtos 3D</span> para criar e vender</p></div>
      <SectionCTA label="ESCOLHER MINHA BIBLIOTECA 3D" notice="delivery" />
    </div>
  </section>
);
export default VSLSection;

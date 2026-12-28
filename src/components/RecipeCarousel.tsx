import SectionCTA from "@/components/SectionCTA";
import { motion } from "framer-motion";
import organizadores from "@/assets/categorias/organizadores.webp.asset.json";
import vasos from "@/assets/categorias/vasos.webp.asset.json";
import chaveiros from "@/assets/categorias/chaveiros.webp.asset.json";
import articulados from "@/assets/categorias/articulados.webp.asset.json";
import personagens from "@/assets/categorias/personagens.webp.asset.json";
import copa2026 from "@/assets/categorias/copa-2026.webp.asset.json";
import natal from "@/assets/categorias/natal.webp.asset.json";
import pontosTuristicos from "@/assets/categorias/pontos-turisticos.webp.asset.json";
import brinquedos from "@/assets/categorias/brinquedos.webp.asset.json";
import decoracaoSala from "@/assets/categorias/decoracao-sala.webp.asset.json";
import veiculos from "@/assets/categorias/veiculos.webp.asset.json";
import canecas from "@/assets/categorias/canecas.webp.asset.json";
import mascotesFutebol from "@/assets/categorias/mascotes-futebol.webp.asset.json";
import utensiliosCozinha from "@/assets/categorias/utensilios-cozinha.webp.asset.json";
import aeromodelos from "@/assets/categorias/aeromodelos.webp.asset.json";
import armasFicticias from "@/assets/categorias/armas-ficticias.webp.asset.json";
import funkos from "@/assets/categorias/funkos.webp.asset.json";
import bolasNatal from "@/assets/categorias/bolas-de-natal.webp.asset.json";
import vilaNatalina from "@/assets/categorias/vila-natalina.webp.asset.json";
import enfeitesNatal from "@/assets/categorias/enfeites-de-natal.webp.asset.json";
import papaiNoel from "@/assets/categorias/papai-noel-articulado.webp.asset.json";
import biscoito from "@/assets/categorias/biscoito-articulado.webp.asset.json";
import bonecoNeve from "@/assets/categorias/boneco-de-neve.webp.asset.json";
import colecaoReligiosa from "@/assets/categorias/colecao-religiosa.webp.asset.json";

import collectionChaveiros from "@/assets/colecoes/chaveiros.webp.asset.json";
import collectionDecoracao from "@/assets/colecoes/decoracao.webp.asset.json";
import collectionNatal from "@/assets/colecoes/natal.webp.asset.json";
import collectionLuminarias from "@/assets/colecoes/luminarias.webp.asset.json";
import collectionPets from "@/assets/colecoes/pets.webp.asset.json";
import collectionVasos from "@/assets/colecoes/vasos.webp.asset.json";

import collectionCarros from "@/assets/colecoes/carros.webp.asset.json";
import collectionAcessorios from "@/assets/colecoes/acessorios.webp.asset.json";
import collectionBrinquedos from "@/assets/colecoes/brinquedos.webp.asset.json";
import collectionSensoriais from "@/assets/colecoes/sensoriais.webp.asset.json";
const collections = [
  { image: collectionCarros, title: "Carros 3D" },
  { image: collectionAcessorios, title: "Acessórios e Utilidades 3D" },
  { image: collectionBrinquedos, title: "Brinquedos Articulados 3D" },
  { image: collectionSensoriais, title: "Brinquedos Sensoriais 3D" },
  { image: collectionChaveiros, title: "Chaveiros 3D" },
  { image: collectionDecoracao, title: "Decoração 3D" },
  { image: collectionNatal, title: "Enfeites de Natal 3D" },
  { image: collectionLuminarias, title: "Luminárias Natalinas 3D" },
  { image: collectionPets, title: "Produtos para Pets 3D" },
  { image: collectionVasos, title: "Vasos e Cachepôs 3D" },
];
const models = [
  { img: organizadores.url, title: "Organizadores", desc: "Suportes e organizadores funcionais" },
  { img: vasos.url, title: "Vasos Decorativos", desc: "Vasos e cachepôs para seus espaços" },
  { img: chaveiros.url, title: "Chaveiros", desc: "Escudos de times e personalizados" },
  { img: articulados.url, title: "Articulados", desc: "Dobráveis com movimento" },
  { img: personagens.url, title: "Personagens", desc: "Desenhos animados e figuras fictícias" },
  { img: copa2026.url, title: "Copa 2026", desc: "Coleção Copa do Mundo 2026" },
  { img: natal.url, title: "Natal", desc: "Decorações para o fim de ano" },
  { img: pontosTuristicos.url, title: "Pontos Turísticos", desc: "Minimundo de monumentos" },
  { img: brinquedos.url, title: "Brinquedos Coloridos", desc: "Figuras fofas para presentear" },
  { img: decoracaoSala.url, title: "Decoração de Sala", desc: "Luminárias, vasos e enfeites" },
  { img: veiculos.url, title: "Veículos", desc: "Carros, caminhões e motos" },
  { img: canecas.url, title: "Canecas Personalizadas", desc: "Canecas diferenciadas para vender" },
  { img: mascotesFutebol.url, title: "Mascotes do Futebol", desc: "Mascotes dos times brasileiros" },
  { img: utensiliosCozinha.url, title: "Utensílios de Cozinha", desc: "Suportes e organizadores práticos" },
  { img: aeromodelos.url, title: "Aeromodelos", desc: "Aviões, drones e planadores" },
  { img: armasFicticias.url, title: "Armas Fictícias", desc: "Peças decorativas para cosplay" },
  { img: funkos.url, title: "Funkos 3D", desc: "Heróis e personagens geek" },
  { img: bolasNatal.url, title: "Bolas de Natal", desc: "Enfeites geométricos para a árvore" },
  { img: vilaNatalina.url, title: "Vila Natalina", desc: "Casas e cenários em miniatura" },
  { img: enfeitesNatal.url, title: "Enfeites de Natal", desc: "Estrelas, sinos e árvores decorativas" },
  { img: papaiNoel.url, title: "Papai Noel Articulado", desc: "Uma figura natalina com movimento" },
  { img: biscoito.url, title: "Biscoito Articulado", desc: "Personagem natalino para presentear" },
  { img: bonecoNeve.url, title: "Boneco de Neve", desc: "Modelo articulado para o Natal" },
  { img: colecaoReligiosa.url, title: "Coleção Religiosa", desc: "Santos, anjos e artigos de fé" },
];
// Coprime steps spread seasonal images among the other categories without changing on render.
const rows = [7, 11].map((step, row) =>
  models.map((_, index) => models[(index * step + row * 5) % models.length])
);

const RecipeCarousel = () => (
  <section className="category-gallery py-8 md:py-10 overflow-hidden" aria-label="Categorias de projetos 3D">
    <div className="container mx-auto px-4 mb-5">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
        <span className="inline-flex items-center gap-1.5 bg-[#FFD700] text-black text-[10px] md:text-sm font-black uppercase tracking-wider mb-4 px-4 py-1.5 rounded-full border border-[#FFD700]">ARQUIVOS STL PARA IMPRESSÃO 3D</span>
        <h2 className="text-3xl md:text-5xl font-black text-green-title leading-tight mb-3"><span className="md:block">Veja o que você vai receber:</span>{" "}<span className="md:block text-heading-highlight">modelos prontos para imprimir</span></h2>
        <p className="text-[#334155] text-base md:text-lg font-medium max-w-2xl mx-auto">De utilidades a peças decorativas e colecionáveis: explore possibilidades para escolher o próximo projeto.</p>
      </motion.div>
    </div>
    <div className="space-y-4">
      <div className="collection-track category-track flex w-max animate-marquee-reverse" aria-label="Carrossel de coleções 3D">
        {[...collections, ...collections].map((collection, index) => (
          <div key={index} className="w-52 md:w-64 mx-2 shrink-0">
            <img src={collection.image.url} alt={collection.title} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-contain rounded-xl shadow-md" />
          </div>
        ))}
      </div>
      {rows.map((row, rowIndex) => (
      <div key={rowIndex} className={`category-track flex w-max ${rowIndex === 0 ? "animate-marquee" : "animate-marquee-reverse"}`} aria-label={`Carrossel de categorias ${rowIndex + 1}`}>
        {[...row, ...row].map((model, i) => (
          <div key={i} className="flex-shrink-0 w-64 mx-2">
            <div className="category-card rounded-lg overflow-hidden border h-full flex flex-col">
              <div className="h-48 bg-muted">
                <img src={model.img} alt={model.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 text-center h-24">
                <p className="font-extrabold text-green-title text-base">{model.title}</p>
                <p className="text-muted-foreground text-xs mt-1">{model.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      ))}
    </div>
    <div className="container mx-auto px-4">
      <SectionCTA label="GARANTIR MINHA BIBLIOTECA 3D" notice="guarantee" />
    </div>
  </section>
);

export default RecipeCarousel;

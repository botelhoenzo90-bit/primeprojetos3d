import { Star, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/topo/logo.png.asset.json";
import headline from "@/assets/topo/titulo-impressora.webp.asset.json";
import AccessNotice from "@/components/AccessNotice";
import megaPack from "@/assets/topo/mega-pack-premium-100mil.webp.asset.json";
import perfil1 from "@/assets/perfis/perfil-1.webp.asset.json";
import perfil2 from "@/assets/perfis/perfil-2.webp.asset.json";
import perfil3 from "@/assets/perfis/perfil-3.webp.asset.json";
import perfil4 from "@/assets/perfis/perfil-4.webp.asset.json";
import perfil5 from "@/assets/perfis/perfil-5.webp.asset.json";
import perfil6 from "@/assets/perfis/perfil-6.webp.asset.json";
const profiles = [perfil1, perfil2, perfil3, perfil4, perfil5, perfil6];
const HeroSection = () => (
  <section className="prime-hero bg-cream text-green-title py-6 md:py-10">
    <div className="max-w-6xl mx-auto px-4 flex flex-col items-center text-center">
      <img src={logo.url} alt="Prime Biblioteca 3D" width={700} height={280} className="w-28 md:w-36 h-auto mb-1.5" loading="eager" decoding="async" />
      <h1 className="mb-1.5 w-full max-w-2xl md:max-w-lg lg:max-w-xl">
        <img src={headline.url} alt="Transforme sua Impressora 3D em uma Máquina de Criar Produtos que Vendem Todos os Dias" width={1600} height={486} fetchPriority="high" className="block w-full h-auto" loading="eager" decoding="async" />
      </h1>
      <p className="mx-auto w-full max-w-2xl text-balance text-green-title text-sm sm:text-base md:text-lg font-extrabold leading-snug md:leading-tight mb-2">Acesse mais de <strong className="inline-block whitespace-nowrap rounded-md bg-primary text-primary-foreground px-2 py-0.5">100 mil arquivos STL</strong> prontos para imprimir e crie produtos incríveis para vender todos os dias.</p>
      <div className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[300px] lg:max-w-[320px] overflow-hidden rounded-lg border-4 border-primary bg-muted" aria-label="Divulgação da Prime Biblioteca 3D com mais de 100 mil arquivos STL">
        <img src={megaPack.url} alt="Mega Pack Premium com mais de 100 mil arquivos STL para impressão 3D, a partir de R$ 10,00, acesso imediato e bônus premium de calculadora de custos e lucros" width={800} height={800} className="block w-full h-auto" loading="eager" decoding="async" />
      </div>
      <ul className="mt-1.5 grid w-full max-w-md grid-cols-2 gap-1.5 text-left font-[Helvetica,Arial,sans-serif] text-xs leading-snug text-foreground md:max-w-4xl md:grid-cols-4" aria-label="O que você encontra na biblioteca">
        {[
          <><strong>+100 mil arquivos STL</strong> prontos para imprimir</>,
          <>Decoração, utilidades, brinquedos e muito mais</>,
          <><strong>Crie peças</strong> para usar, presentear ou vender</>,
          <><strong>Acesso imediato</strong> à plataforma</>,
        ].map((benefit, index) => (
          <li key={index} className="flex items-center gap-1.5 rounded-lg border border-primary/45 bg-primary/10 px-2 py-1.5 shadow-sm"><CircleCheck className="h-4 w-4 md:h-5 md:w-5 shrink-0 fill-primary text-background" aria-hidden="true" /><span>{benefit}</span></li>
        ))}
      </ul>
      <Button asChild className="mt-2 h-auto w-full max-w-md whitespace-normal bg-cta hover:bg-cta-hover prime-cta text-primary-foreground font-black text-base md:text-lg px-4 py-3 rounded-lg">
        <a href="#oferta">GARANTIR MEU ACESSO AGORA <span aria-hidden="true">↓</span></a>
      </Button>
      <AccessNotice variant="delivery" />
      <div className="mt-3 flex flex-col items-center gap-2">
        <div className="flex justify-center -space-x-2" aria-label="Fotos ilustrativas de perfis">
          {profiles.map((profile, i) => <img key={profile.asset_id} src={profile.url} alt={`Perfil ilustrativo ${i + 1}`} className="w-11 h-11 rounded-full object-cover border-2 border-background" />)}
        </div>
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <div className="flex shrink-0 gap-0.5 text-gold" aria-label="Cinco estrelas decorativas">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 sm:h-[18px] sm:w-[18px] fill-current" />)}</div>
          <p className="whitespace-nowrap text-xs sm:text-sm md:text-base font-extrabold text-[#17324D]">4,9 / 5,0 <span className="font-medium text-muted-foreground">• 3742 avaliações!</span></p>
        </div>
      </div>
    </div>
  </section>
);
export default HeroSection;

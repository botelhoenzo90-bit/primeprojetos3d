import { Star, CircleCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/topo/logo.png.asset.json";
import headline from "@/assets/topo/titulo-impressora.webp.asset.json";
import megaPack from "@/assets/topo/mega-pack-stl.webp.asset.json";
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
      <img src={logo.url} alt="Prime Biblioteca 3D" width={700} height={280} className="w-48 md:w-56 h-auto mb-3" loading="eager" decoding="async" />
      <h1 className="mb-4 w-full max-w-4xl">
        <img src={headline.url} alt="Transforme sua Impressora 3D em uma Máquina de Criar Produtos que Vendem Todos os Dias" width={1600} height={486} fetchPriority="high" className="block w-full h-auto" loading="eager" decoding="async" />
      </h1>
      <p className="hero-subtitle w-full max-w-4xl text-green-title text-base sm:text-lg md:text-2xl font-extrabold leading-snug md:leading-tight mb-5">Acesse mais de <strong className="inline-block whitespace-nowrap rounded-md bg-primary text-primary-foreground px-2 py-0.5">100 mil arquivos STL</strong> prontos para imprimir e crie produtos incríveis para vender todos os dias.</p>
      <div className="w-full max-w-[320px] md:max-w-[400px] overflow-hidden rounded-lg border-4 border-primary bg-muted" aria-label="Divulgação da Prime Biblioteca 3D com mais de 100 mil arquivos STL por R$ 10,00">
        <img src={megaPack.url} alt="Mega Pack com mais de 100 mil arquivos STL para impressão 3D por apenas R$ 10,00, acesso imediato e bônus de calculadora de custos e lucros" width={900} height={900} className="block w-full h-auto" loading="eager" decoding="async" />
      </div>
      <ul className="mt-5 w-full max-w-md space-y-2.5 text-left text-sm md:text-base leading-snug" aria-label="O que você encontra na biblioteca">
        {[
          <><strong>Arquivos STL prontos para imprimir</strong> e explorar na sua impressora 3D</>,
          <>Decoração, utilidades, brinquedos e <strong>muitas outras categorias</strong></>,
          <><strong>Crie peças para usar, presentear ou vender</strong>, respeitando a licença de cada modelo</>,
          <><strong>Pagamento único</strong>, acesso digital após a confirmação</>,
        ].map((benefit, index) => (
          <li key={index} className="flex items-start gap-2"><CircleCheck className="mt-0.5 h-4 w-4 md:h-5 md:w-5 shrink-0 text-green-600" aria-hidden="true" /><span>{benefit}</span></li>
        ))}
      </ul>
      <Button asChild className="mt-4 h-auto w-full max-w-md whitespace-normal bg-cta hover:bg-cta-hover prime-cta text-primary-foreground font-black text-base md:text-lg px-6 py-4 rounded-lg">
        <a href="#oferta">GARANTIR MEU ACESSO AGORA <span aria-hidden="true">↓</span></a>
      </Button>
      <div className="mt-3 max-w-sm text-xs md:text-sm leading-relaxed text-muted-foreground">
        <p>Você recebe o acesso na hora, direto no seu</p>
        <p className="flex items-center justify-center gap-1.5 font-bold text-green-title">
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-green-600" role="img" aria-label="WhatsApp"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.15 1.6 5.95L0 24l6.25-1.64a11.9 11.9 0 0 0 5.8 1.48h.01C18.64 23.84 24 18.48 24 11.9c0-3.19-1.24-6.18-3.48-8.42ZM12.06 21.82a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 0 1-1.51-5.26c0-5.48 4.46-9.94 9.95-9.94a9.87 9.87 0 0 1 7.03 2.91 9.86 9.86 0 0 1 2.91 7.04c0 5.48-4.46 9.94-9.94 9.94Zm5.45-7.45c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.3 1.26.48 1.69.61.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35Z" /></svg>
          <span>WhatsApp</span><span className="font-normal">e</span><Mail className="h-4 w-4 text-primary" aria-hidden="true" /><span>e-mail</span>
        </p>
        <p className="mt-1 text-[10px] md:text-xs">Após a confirmação do pagamento.</p>
      </div>
      <div className="mt-4 flex flex-col items-center gap-2">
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

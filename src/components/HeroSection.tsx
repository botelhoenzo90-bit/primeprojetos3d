import { Button } from "@/components/ui/button";
import { formatOfferPrice, OFFER_PRICES } from "@/lib/offer-prices";
import logo from "@/assets/topo/logo.png.asset.json";
import headline from "@/assets/topo/titulo-impressora.webp.asset.json";
import biblioteca100mil from "@/assets/topo/biblioteca-100mil.webp.asset.json";

const HeroSection = () => (
  <section className="prime-hero bg-cream text-green-title py-6 md:py-10">
    <div className="max-w-6xl mx-auto px-4 flex flex-col items-center text-center">
      <img src={logo.url} alt="Prime Biblioteca 3D" width={700} height={280} className="w-48 md:w-56 h-auto mb-3" loading="eager" decoding="async" />
      <h1 className="mb-4 w-full max-w-4xl">
        <img src={headline.url} alt="Transforme sua Impressora 3D em uma Máquina de Criar Produtos que Vendem Todos os Dias" width={1600} height={486} fetchPriority="high" className="block w-full h-auto" loading="eager" decoding="async" />
      </h1>
      <p className="hero-subtitle w-full max-w-4xl text-green-title text-base sm:text-lg md:text-2xl font-extrabold leading-snug md:leading-tight mb-5">Acesse <strong className="inline-block whitespace-nowrap rounded-md bg-primary text-primary-foreground px-2 py-0.5">arquivos STL</strong> prontos para imprimir e crie produtos incríveis para vender todos os dias.</p>
      <div className="w-full max-w-[320px] md:max-w-[400px] overflow-hidden rounded-lg border-4 border-primary bg-muted" aria-label="Divulgação da Prime Biblioteca 3D">
        <img src={biblioteca100mil.url} alt="Mega Pack de arquivos STL para impressão 3D" width={1000} height={1000} className="block w-full h-auto" loading="eager" decoding="async" />
      </div>
      <p className="mt-3 max-w-md text-xs sm:text-sm font-bold leading-relaxed text-green-title">Básico: +50 mil arquivos por {formatOfferPrice(OFFER_PRICES.basic)} • Premium: +100 mil arquivos por {formatOfferPrice(OFFER_PRICES.premium)}.</p>
      <Button asChild className="mt-4 h-auto w-full max-w-md whitespace-normal bg-cta hover:bg-cta-hover prime-cta text-primary-foreground font-black text-base md:text-lg px-6 py-4 rounded-lg">
        <a href="#oferta">GARANTIR MEU ACESSO AGORA <span aria-hidden="true">↓</span></a>
      </Button>
      <p className="mt-4 text-xs sm:text-sm font-extrabold text-green-title">Pagamento único • Acesso digital • Garantia de 7 dias</p>
    </div>
  </section>
);
export default HeroSection;

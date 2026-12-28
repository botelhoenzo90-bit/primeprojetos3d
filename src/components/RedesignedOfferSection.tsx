import { useEffect, useState, type MouseEvent } from "react";
import { Check, ChevronDown, ChevronUp, Gift, ShieldCheck, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BONUS_CONTENT } from "@/lib/bonus-content";
import { CHECKOUT_URLS, withMarketingParams } from "@/lib/checkout-links";
import { formatOfferPrice, OFFER_PRICES } from "@/lib/offer-prices";
import { rememberCheckoutStart, trackInitiateCheckout, type CheckoutPlan } from "@/lib/meta-events";
import produtoAsset from "@/assets/topo/biblioteca-100mil.webp.asset.json";
import paymentMethods from "@/assets/payment-methods.png";

const premiumItems = [
  "+100.000 arquivos STL para impressão 3D",
  "Biblioteca organizada por categorias",
  "Modelos para decoração, utilidades e colecionáveis",
  "Acesso digital após a confirmação",
  "Pagamento único",
  "Garantia de 7 dias",
];

const basicItems = [
  "+50.000 arquivos STL",
  "Acesso organizado por categorias",
  "Acesso digital após a confirmação",
  "Garantia de 7 dias",
];

const RedesignedOfferSection = () => {
  const [showAllBonuses, setShowAllBonuses] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);

  useEffect(() => {
    if (!showUpgrade) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [showUpgrade]);

  const checkoutHref = (plan: CheckoutPlan) => withMarketingParams(CHECKOUT_URLS[plan]);

  const handleCheckout = async (event: MouseEvent<HTMLAnchorElement>, plan: CheckoutPlan) => {
    event.preventDefault();
    const destination = withMarketingParams(event.currentTarget.href);
    rememberCheckoutStart(plan);
    await Promise.race([
      trackInitiateCheckout(plan).catch(() => undefined),
      new Promise<void>((resolve) => setTimeout(resolve, 600)),
    ]);
    window.location.href = destination;
  };

  const visibleBonuses = showAllBonuses ? BONUS_CONTENT : BONUS_CONTENT.slice(0, 5);

  return (
    <>
      <section id="oferta-nova" className="bg-cream py-10 md:py-14" aria-labelledby="oferta-nova-title">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-gold px-4 py-2 text-[11px] font-black uppercase tracking-wider text-foreground">Oferta especial</span>
            <h2 id="oferta-nova-title" className="mt-4 text-3xl font-black leading-tight text-green-title md:text-5xl">Tudo o que você vai <span className="text-heading-highlight">receber</span></h2>
            <p className="mt-3 text-base font-bold text-green-title md:text-2xl">Escolha o pacote ideal para você<br className="md:hidden" /> e comece agora mesmo!</p>
          </div>

          <div className="mx-auto max-w-2xl">
            <article className="relative rounded-3xl border-2 border-primary bg-green-title text-cream shadow-2xl">
              <div className="absolute left-1/2 top-0 z-10 w-max -translate-x-1/2 -translate-y-1/2 rounded-full bg-cta px-5 py-2 text-xs font-black uppercase tracking-wide text-primary-foreground shadow-md md:text-sm">Plano completo</div>
              <div className="p-5 pt-8 md:p-8 md:pt-10">
                <div className="text-center">
                  <p className="text-xs font-black uppercase tracking-widest text-cream/70">Prime Biblioteca 3D</p>
                  <h3 className="mt-2 text-3xl font-black md:text-4xl">Pacote Premium</h3>
                  <p className="mt-2 text-sm font-semibold text-cream/75">+100 mil arquivos STL • 19 coleções bônus</p>
                </div>

                <img
                  src={produtoAsset.url}
                  alt="Biblioteca digital de arquivos STL para impressão 3D"
                  width={1000}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto my-5 w-full max-w-md rounded-xl object-contain"
                />

                <ul className="mx-auto max-w-md space-y-2.5">
                  {premiumItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-cream/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="my-6 border-t border-cream/20" />
                <div className="text-center">
                  <p className="text-xs font-black uppercase tracking-widest text-cream/70">19 bônus inclusos</p>
                  <ul className="mx-auto mt-4 max-w-md space-y-2 text-left">
                    {visibleBonuses.map((bonus) => (
                      <li key={bonus.title} className="flex items-center gap-2 text-xs font-semibold">
                        <Gift className="h-4 w-4 shrink-0 text-gold" />
                        <span className="min-w-0 flex-1 text-cream/90">{bonus.title}</span>
                        <span className="whitespace-nowrap text-cream/55 line-through">R$ {bonus.price},00</span>
                        <span className="rounded-full bg-cta px-2 py-0.5 text-[10px] font-black uppercase text-primary-foreground">Grátis</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowAllBonuses((current) => !current)}
                    className="mt-4 h-auto rounded-full px-4 py-2 text-xs font-black text-cream hover:bg-cream/10 hover:text-cream"
                    aria-expanded={showAllBonuses}
                  >
                    {showAllBonuses ? <ChevronUp className="mr-1.5 h-4 w-4" /> : <ChevronDown className="mr-1.5 h-4 w-4" />}
                    {showAllBonuses ? "Mostrar menos bônus" : "Ver todos os 19 bônus"}
                  </Button>
                </div>

                <div className="mt-5 text-center">
                  <p className="text-lg font-bold text-cream/55 line-through">R$ 97,00</p>
                  <p className="text-sm font-semibold text-cream/75">por apenas</p>
                  <p className="text-5xl font-black tracking-tight text-cream md:text-6xl">{formatOfferPrice(OFFER_PRICES.premium)}</p>
                  <p className="mt-2 inline-block rounded-full bg-cta px-4 py-1.5 text-xs font-black text-primary-foreground">Você economiza {formatOfferPrice(97 - OFFER_PRICES.premium)}</p>
                </div>

                <Button asChild className="mt-6 h-auto w-full whitespace-normal rounded-xl px-5 py-4 text-sm font-black uppercase md:text-lg">
                  <a href={checkoutHref("premium")} onClick={(event) => handleCheckout(event, "premium")} className="prime-cta flex items-center justify-center gap-2 text-center">
                    <Zap className="h-5 w-5 shrink-0" /> Quero o plano completo
                  </a>
                </Button>
                <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs font-semibold text-cream/75">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-cta" /> Pagamento seguro via cartão, Pix ou boleto
                </div>
                <img src={paymentMethods} alt="Métodos de pagamento aceitos" className="mx-auto mt-3 w-full max-w-sm" loading="lazy" decoding="async" />
                <p className="mt-3 text-center text-xs font-semibold text-cream/70">Acesso pelo WhatsApp e e-mail após a confirmação.</p>
              </div>
            </article>

            <p className="mt-8 text-center text-sm font-semibold text-muted-foreground">Prefere uma opção mais simples?</p>
            <article className="mt-3 rounded-2xl border border-border bg-card p-5 shadow-lg md:p-7">
              <div className="text-center">
                <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-black uppercase tracking-wider text-secondary-foreground">Plano básico</span>
                <h3 className="mt-3 text-2xl font-black text-green-title">Biblioteca STL 3D</h3>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">+50 mil arquivos STL, sem os bônus do Premium</p>
              </div>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <ul className="space-y-2.5">
                  {basicItems.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm font-bold text-cta">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" /> <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2.5">
                  {BONUS_CONTENT.slice(0, 5).map((bonus) => (
                    <li key={bonus.title} className="flex items-start gap-2 text-sm font-semibold text-muted-foreground">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> <span className="line-through">{bonus.title}</span>
                    </li>
                  ))}
                  <li className="text-xs font-semibold text-muted-foreground">E outros 14 bônus disponíveis apenas no Premium.</li>
                </ul>
              </div>
              <div className="mt-6 text-center">
                <p className="text-4xl font-black text-green-title">{formatOfferPrice(OFFER_PRICES.basic)}</p>
                <Button type="button" onClick={() => setShowUpgrade(true)} className="prime-cta-basic mt-4 h-auto w-full whitespace-normal rounded-xl px-5 py-4 text-sm font-black uppercase md:text-lg">Escolher plano básico</Button>
                <p className="mt-3 text-xs font-semibold text-muted-foreground">Pagamento único • Acesso pelo WhatsApp e e-mail</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {showUpgrade && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/70 p-4" onClick={() => setShowUpgrade(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="new-upgrade-title" className="relative w-full max-w-md rounded-2xl border-2 border-primary bg-background p-5 shadow-2xl" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") setShowUpgrade(false); }}>
            <button type="button" aria-label="Fechar oferta" onClick={() => setShowUpgrade(false)} className="absolute right-2 top-2 rounded-full p-2 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-wider text-heading-highlight">Oferta especial</p>
              <h3 id="new-upgrade-title" className="mt-2 text-2xl font-black text-green-title">Leve o Premium por {formatOfferPrice(OFFER_PRICES.upgrade)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">+100 mil arquivos STL e todos os 19 bônus, em vez do Básico.</p>
              <p className="mt-4 text-4xl font-black text-cta">{formatOfferPrice(OFFER_PRICES.upgrade)}</p>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <Button asChild className="h-auto w-full whitespace-normal rounded-xl px-4 py-3 text-sm font-black uppercase"><a href={checkoutHref("upgrade")} onClick={(event) => handleCheckout(event, "upgrade")} className="prime-cta">Garantir tudo por {formatOfferPrice(OFFER_PRICES.upgrade)}</a></Button>
              <Button asChild className="h-auto w-full whitespace-normal rounded-xl px-4 py-3 text-xs font-bold"><a href={checkoutHref("basic")} onClick={(event) => { setShowUpgrade(false); handleCheckout(event, "basic"); }} className="prime-cta-basic">Continuar com o Básico — {formatOfferPrice(OFFER_PRICES.basic)}</a></Button>
            </div>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground"><ShieldCheck className="h-4 w-4 text-cta" /> Pagamento seguro</p>
          </div>
        </div>
      )}
    </>
  );
};

export default RedesignedOfferSection;

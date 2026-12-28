import { ArrowRight, Check, Clock3, Download, FolderOpen, Layers3, Printer, Target, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import CompatibilitySection from "@/components/CompatibilitySection";
import FAQSection from "@/components/FAQSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import RedesignedOfferSection from "@/components/RedesignedOfferSection";

const painPoints = [
  { title: "Horas procurando", desc: "Vários sites, pastas soltas e arquivos que você nunca abre." },
  { title: "Dúvida antes de imprimir", desc: "Você baixa o modelo, mas não sabe se vale o tempo e o filamento." },
  { title: "Impressora parada", desc: "Sem uma ideia clara, o próximo projeto fica sempre para depois." },
  { title: "Medo de errar", desc: "Falta um ponto de partida para testar pequenos produtos com mais critério." },
];

const oldWay = [
  "Pack gigante e bagunçado",
  "Arquivos sem organização",
  "Você não sabe o que imprimir primeiro",
  "Mais tempo procurando do que criando",
];

const newWay = [
  "Categorias para explorar",
  "Modelos separados por tema",
  "Você escolhe um nicho e começa pequeno",
  "Mais tempo imprimindo e testando",
];

const benefits = [
  { icon: Clock3, title: "Economia de tempo", desc: "Encontre ideias por categoria sem abrir dezenas de abas." },
  { icon: Layers3, title: "Variedade de nichos", desc: "Decoração, utilidades, veículos, chaveiros e colecionáveis." },
  { icon: Target, title: "Escolha com intenção", desc: "Compare modelos e pense no público antes de imprimir." },
  { icon: Printer, title: "Comece no seu ritmo", desc: "Teste poucas unidades e ajuste os próximos projetos." },
];

const steps = [
  { icon: FolderOpen, title: "Escolha uma categoria", desc: "Veja os modelos e separe os que combinam com seu projeto." },
  { icon: Download, title: "Baixe e prepare", desc: "Abra o STL no fatiador e ajuste para sua impressora." },
  { icon: Printer, title: "Imprima e teste", desc: "Colecione, presenteie ou avalie a resposta do público." },
];

const closingRows = [
  ["Procurando arquivos em vários sites", "Explorando categorias em um só lugar"],
  ["Baixando sem saber o que fazer", "Escolhendo um projeto por vez"],
  ["Impressora parada", "Novos testes na sua rotina"],
  ["Decisão no escuro", "Mais clareza para começar"],
];

const NewCta = ({ label = "QUERO COMEÇAR AGORA" }: { label?: string }) => (
  <div className="mt-7 flex flex-col items-center text-center">
    <Button asChild className="h-auto w-full max-w-md whitespace-normal rounded-xl px-6 py-4 text-sm font-black uppercase md:text-lg">
      <a href="#oferta-nova" className="prime-cta flex items-center justify-center gap-2">{label}<ArrowRight className="h-5 w-5 shrink-0" /></a>
    </Button>
    <p className="mt-3 text-xs font-bold text-cream/70">Pagamento único • Garantia de 7 dias</p>
  </div>
);

const ImprovedVersion = () => (
  <div aria-label="Nova versão da página para comparação">
    <section className="border-y-4 border-topbar bg-foreground px-4 py-6 text-center text-background" aria-label="Divisor da nova versão">
      <p className="text-xs font-black uppercase tracking-widest text-gold md:text-sm">Para comparar</p>
      <h2 className="mt-2 text-2xl font-black leading-tight md:text-4xl">Daqui para baixo é a nova versão</h2>
      <p className="mx-auto mt-2 max-w-2xl text-sm text-background/75 md:text-base">A versão acima foi mantida. Mesma oferta e mesmos preços; mudam a apresentação, a ordem das seções e a copy.</p>
    </section>

    <section className="bg-card py-10 md:py-14">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-black uppercase tracking-widest text-heading-highlight">O problema não é ter arquivos</span>
          <h2 className="mt-3 text-3xl font-black leading-tight text-green-title md:text-5xl">Você não precisa de mais uma pasta cheia de STL.</h2>
          <p className="mt-3 text-base font-semibold text-muted-foreground md:text-lg">Precisa escolher melhor o que imprimir, testar e oferecer.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {painPoints.map((point) => (
            <article key={point.title} className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-start gap-3">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <div><h3 className="font-black text-green-title">{point.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.desc}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-sage-light py-10 md:py-14">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black leading-tight text-green-title md:text-5xl">Por que a Prime é diferente dos packs que você já baixou</h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">Mais organização para você sair da busca e começar um projeto.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-destructive/30 bg-card p-5 md:p-6">
            <h3 className="text-center text-sm font-black uppercase tracking-widest text-destructive">Jeito antigo</h3>
            <ul className="mt-5 space-y-4">
              {oldWay.map((item) => <li key={item} className="flex items-start gap-3 text-sm font-semibold text-muted-foreground"><X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />{item}</li>)}
            </ul>
          </article>
          <article className="rounded-2xl border-2 border-cta bg-card p-5 shadow-lg md:p-6">
            <h3 className="text-center text-sm font-black uppercase tracking-widest text-cta">Com a Prime</h3>
            <ul className="mt-5 space-y-4">
              {newWay.map((item) => <li key={item} className="flex items-start gap-3 text-sm font-bold text-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cta" />{item}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section className="bg-background py-10 md:py-14">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="text-center text-3xl font-black text-green-title md:text-4xl">Vantagens de ter a <span className="text-heading-highlight">Prime Biblioteca 3D</span></h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return <article key={benefit.title} className="rounded-2xl border border-border bg-card p-5 text-center"><Icon className="mx-auto h-6 w-6 text-heading-highlight" /><h3 className="mt-3 font-black text-green-title">{benefit.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.desc}</p></article>;
          })}
        </div>
      </div>
    </section>

    <section className="bg-green-title py-10 text-cream md:py-14">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="text-center text-3xl font-black md:text-4xl">Como funciona?</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return <article key={step.title} className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cta text-primary-foreground"><Icon className="h-6 w-6" /></div><p className="mt-3 text-xs font-black uppercase tracking-widest text-gold">Passo {index + 1}</p><h3 className="mt-1 font-black">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-cream/75">{step.desc}</p></article>;
          })}
        </div>
        <NewCta label="QUERO MEU ACESSO AGORA" />
      </div>
    </section>

    <CompatibilitySection />
    <RedesignedOfferSection />
    <GuaranteeSection ctaHref="#oferta-nova" />
    <FAQSection ctaHref="#oferta-nova" />

    <section className="bg-green-title py-10 text-cream md:py-14">
      <div className="container mx-auto max-w-4xl px-4">
        <h2 className="text-center text-3xl font-black leading-tight md:text-4xl">Você pode continuar procurando.<br /><span className="text-gold">Ou começar com mais clareza.</span></h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-cream/20">
          {closingRows.map(([before, after]) => (
            <div key={before} className="grid grid-cols-2 border-b border-cream/15 last:border-b-0">
              <p className="flex items-center gap-2 bg-foreground/20 p-3 text-xs font-semibold text-cream/70 md:p-4 md:text-sm"><X className="h-4 w-4 shrink-0 text-destructive" />{before}</p>
              <p className="flex items-center gap-2 bg-cta/10 p-3 text-xs font-bold text-cream md:p-4 md:text-sm"><Check className="h-4 w-4 shrink-0 text-cta" />{after}</p>
            </div>
          ))}
        </div>
        <NewCta label="QUERO A PRIME BIBLIOTECA 3D" />
      </div>
    </section>
  </div>
);

export default ImprovedVersion;

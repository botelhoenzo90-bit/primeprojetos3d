import WistiaVideo from "@/components/WistiaVideo";
import SectionCTA from "@/components/SectionCTA";

const SalesVideoSection = () => (
  <section className="bg-white px-4 py-10 md:py-14 text-center" aria-label="Conheça o Mega Pack em vídeo">
    <div className="mx-auto max-w-3xl">
      <h2 className="text-2xl md:text-4xl font-black leading-tight text-green-title">PARE DE PERDER HORAS PROCURANDO <span className="text-heading-highlight">ARQUIVOS STL NA INTERNET</span></h2>
      <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground">Encontre ideias em uma biblioteca organizada por categorias e escolha o próximo modelo para imprimir.</p>
      <p className="mt-5 text-sm font-extrabold text-green-title">ASSISTA O VÍDEO ABAIXO 👇</p>
      <div className="mx-auto mt-3 max-w-[300px] md:max-w-[340px] overflow-hidden rounded-xl border-2 border-primary bg-muted shadow-xl">
        <WistiaVideo mediaId="ayv7907byl" aspect={9 / 16} />
      </div>
      <SectionCTA label="QUERO MEU ACESSO AGORA" notice="delivery" />
    </div>
  </section>
);

export default SalesVideoSection;
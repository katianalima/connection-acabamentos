import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Menu, X, Star, Award, HardHat, Ruler, BookOpen,
  Home, DoorOpen, Target, Phone, Mail, Instagram,
  MessageCircle, Sparkles, ShieldCheck, Clock, ShoppingBag,
} from "lucide-react";

import heroImg from "@/assets/hero.asset.json";
import pisoImg from "@/assets/piso-quarto.asset.json";
import portasImg from "@/assets/portas.asset.json";
import instaladorImg from "@/assets/instalador.asset.json";
import salaImg from "@/assets/sala.asset.json";
import transformacoesImg from "@/assets/transformacoes.asset.json";
import beneficiosImg from "@/assets/beneficios.asset.json";
import reviewCristiane from "@/assets/review-cristiane.asset.json";
import reviewMariana from "@/assets/review-mariana.asset.json";
import reviewMarcos from "@/assets/review-marcos.asset.json";
import reviewAllan from "@/assets/review-allan.asset.json";
import prodRodapePoli from "@/assets/prod-rodape-poli.asset.json";
import prodVinilico from "@/assets/prod-vinilico.asset.json";
import prodRodapeMdf from "@/assets/prod-rodape-mdf.asset.json";
import prodEucafloor from "@/assets/prod-eucafloor.asset.json";
import prodPerfis from "@/assets/prod-perfis.asset.json";
import prodManta from "@/assets/prod-manta.asset.json";
import logoImg from "@/assets/logo-diamond.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Connection Casa e Acabamentos — Pisos, Painéis e Portas em Londrina/PR" },
      { name: "description", content: "Instalação premium de pisos laminados, vinílicos, painéis e portas em Londrina/PR. +10 anos transformando lares com qualidade, pontualidade e confiança." },
      { property: "og:title", content: "Connection Casa e Acabamentos — Pisos, Painéis e Portas em Londrina/PR" },
      { property: "og:description", content: "Instalação premium de pisos laminados, vinílicos, painéis e portas em Londrina/PR. +10 anos transformando lares com qualidade, pontualidade e confiança." },
      { property: "og:image", content: heroImg.url },
      { name: "twitter:image", content: heroImg.url },
    ],
  }),
  component: LandingPage,
});

const WHATSAPP = "https://wa.me/5543999267828";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function LandingPage() {
  return (
    <div className="bg-navy-gradient min-h-screen text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Products />
        <Gallery />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/* ─────────────── HEADER ─────────────── */
function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre Nós" },
    { href: "#produtos", label: "Produtos" },
    { href: "#contato", label: "Contato" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#050814]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center min-w-0 shrink-0" aria-label="Connection Casa e Acabamentos">
          <img src={logoImg.url} alt="Connection Acabamentos" className="h-10 sm:h-12 w-auto object-contain" />
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-white/70 hover:text-[#D4AF37] transition-colors">{l.label}</a>
          ))}
        </nav>
        <a href={WHATSAPP} target="_blank" rel="noopener" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E8C458] to-[#D4AF37] text-[#0B132B] font-semibold text-sm hover:scale-105 transition-transform shadow-lg shadow-[#D4AF37]/20">
          <MessageCircle className="w-4 h-4" /> Falar com Especialista
        </a>
        <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2 shrink-0" aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-white/5 bg-[#050814]/95 backdrop-blur-xl">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-base text-white/80 hover:text-[#D4AF37] border-b border-white/5">{l.label}</a>
            ))}
            <a href={WHATSAPP} target="_blank" rel="noopener" className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#E8C458] to-[#D4AF37] text-[#0B132B] font-semibold">
              <MessageCircle className="w-4 h-4" /> Falar com Especialista
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  return (
    <section id="inicio" className="relative pt-28 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Texto — no mobile aparece primeiro (topo), no desktop fica à esquerda */}
          <motion.div {...fadeUp} className="order-1 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-xs tracking-widest text-[#D4AF37] font-semibold uppercase">Londrina · PR</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] mb-6">
              Liberte o Potencial Oculto do <span className="text-gold-gradient">Seu Lar.</span>
            </h1>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white/90 leading-tight mb-6">
              Você Merece Essa Sensação de Conquista <span className="text-gold-gradient">Todos os Dias.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-8">
              Do concreto frio ao conforto absoluto. Há mais de uma década dominamos o mercado com a instalação de pisos e portas que impressionam logo no primeiro passo. Não vendemos reformas, entregamos o acabamento da sua nova vida.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-8">
              {[1,2,3,4,5].map((i) => <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />)}
              <span className="text-sm text-white/70 ml-2">Avaliação Máxima no Google</span>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="pulse-gold inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#E8C458] via-[#D4AF37] to-[#A9871F] text-[#0B132B] font-bold text-base sm:text-lg hover:scale-[1.03] transition-transform">
              Construa Seu Futuro. Comece Hoje. →
            </a>
          </motion.div>

          {/* Imagem — no mobile aparece abaixo do texto, no desktop à direita */}
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }} className="order-2 relative w-full">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#D4AF37]/20 to-transparent rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-[#D4AF37]/20 shadow-2xl shadow-black/50 bg-[#050814] p-3 sm:p-5">
              <img
                src={heroImg.url}
                alt="Transformação antes e depois — sala com vista para o pôr do sol"
                className="w-full h-auto max-h-[60vh] lg:max-h-[70vh] object-contain rounded-xl block mx-auto"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── TRUST BAR ─────────────── */
function TrustBar() {
  const items = [
    { icon: Award, label: "+10 Anos", sub: "de Experiência" },
    { icon: HardHat, label: "Consultoria", sub: "e Administração de Obras" },
    { icon: Ruler, label: "Mão de Obra", sub: "Altamente Especializada" },
    { icon: BookOpen, label: "Provérbios 16:3", sub: "Fé em cada projeto" },
  ];
  return (
    <section className="border-y border-white/5 bg-[#050814]/60 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
        {items.map((it, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="flex items-center gap-3">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 grid place-items-center">
              <it.icon className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm sm:text-base leading-tight">{it.label}</div>
              <div className="text-[11px] sm:text-xs text-white/60 leading-tight">{it.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── ABOUT ─────────────── */
function About() {
  return (
    <section id="sobre" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.08)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 opacity-[0.04] bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22><path d=%22M30 0L60 30L30 60L0 30Z%22 fill=%22none%22 stroke=%22%23D4AF37%22 stroke-width=%220.5%22/></svg>')]" />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div {...fadeUp}>
          <div className="text-xs tracking-[0.3em] text-[#D4AF37] font-semibold uppercase mb-4">Sobre Nós</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-8">
            A Engenharia Por Trás da <span className="text-gold-gradient">Perfeição</span>
          </h2>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl mx-auto">
            Comandada por <span className="text-white font-semibold">Higor Yoshii</span>, a Connection Acabamentos nasceu com um propósito inegociável: elevar o padrão da construção civil em Londrina e região. Com mais de <span className="text-[#D4AF37] font-semibold">12 anos de experiência</span> consolidada, não somos apenas instaladores — somos consultores de obras especializados em materializar a sua visão.
          </p>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl mx-auto mt-5">
            O nosso alicerce é a fé <span className="italic text-[#D4AF37]">(Provérbios 16:3)</span>, a disciplina implacável e o compromisso com a excelência. Quando confia o seu projeto à nossa equipa, garante um acabamento milimétrico, pontualidade rigorosa e a tranquilidade que a sua família merece.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── SERVICES BENTO ─────────────── */
function Services() {
  const cards = [
    {
      icon: Home, img: pisoImg.url, tag: "Pisos Laminados & Vinílicos",
      title: "O Investimento Que Valoriza o Seu Refúgio",
      text: "Sinta o aconchego em cada passo. Transformamos o seu espaço num verdadeiro lar, onde o conforto térmico, o silêncio e a beleza abraçam a sua família todos os dias.",
      span: "lg:col-span-2 lg:row-span-2",
    },
    {
      icon: DoorOpen, img: portasImg.url, tag: "Assentamento de Portas",
      title: "A Porta de Entrada para a Sofisticação",
      text: "A primeira impressão importa. Instalação impecável com precisão milimétrica que eleva o status e a segurança do seu ambiente.",
    },
    {
      icon: Target, img: instaladorImg.url, tag: "Compromisso & Foco",
      title: "Maestria em Cada Detalhe",
      text: "Fé para acreditar, foco para executar. Trabalhamos com disciplina implacável para garantir que o seu projeto seja entregue com organização, limpeza e pontualidade.",
    },
  ];
  return (
    <section id="especialidades" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div {...fadeUp} className="text-center mb-14 max-w-3xl mx-auto">
          <div className="text-xs tracking-[0.3em] text-[#D4AF37] font-semibold uppercase mb-3">Especialidades</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
            Excelência Que Se Vê.<br />
            <span className="text-gold-gradient">Aconchego Que Se Sente.</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-5 auto-rows-fr">
          {cards.map((c, i) => (
            <motion.article
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] hover:border-[#D4AF37]/40 transition-all ${c.span ?? ""}`}
            >
              <div className="relative h-56 sm:h-64 lg:h-full lg:min-h-[240px] overflow-hidden">
                <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/70 to-transparent" />
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                  <div className="inline-flex items-center gap-2 mb-3 self-start">
                    <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 grid place-items-center">
                      <c.icon className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <span className="text-[10px] tracking-widest uppercase text-[#D4AF37] font-semibold">{c.tag}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl mb-2 leading-tight">{c.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed max-w-md">{c.text}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── PRODUCTS ─────────────── */
function Products() {
  const products = [
    { img: prodRodapePoli.url, title: "Rodapé Premium Poliestireno (10cm)", desc: "100% à prova d'água, imune a cupins e acabamento impecável. A moldura perfeita para a sua casa.", price: "R$ 79,90", unit: "/m" },
    { img: prodVinilico.url, title: "Piso Vinílico Ruffino Sofisticato", desc: "Conforto térmico, silêncio absoluto e textura de madeira nobre. Sofisticação que transforma o ambiente.", price: "R$ 79,90", unit: "/m²" },
    { img: prodRodapeMdf.url, title: "Rodapé MDF 7cm (Linha Estilo)", desc: "Versatilidade incomparável. Escolha entre dezenas de texturas amadeiradas para o acabamento ideal.", price: "R$ 34,90", unit: "/m" },
    { img: prodEucafloor.url, title: "Eucafloor Prime Click", desc: "Tecnologia Bacterban e sistema de encaixe rápido. Saúde, durabilidade e sofisticação em um só piso.", price: "R$ 65,90", unit: "/m²" },
    { img: prodPerfis.url, title: "Perfis de Dilatação e Transição", desc: "Acabamento técnico profissional. Garante a união perfeita e segura entre ambientes.", price: "R$ 89,90", unit: "" },
    { img: prodManta.url, title: "Manta Acrílica 2mm", desc: "Proteção essencial. Reduz ruídos, isola temperatura e aumenta a vida útil do seu laminado.", price: "R$ 9,90", unit: "" },
  ];
  return (
    <section id="produtos" className="py-20 sm:py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div {...fadeUp} className="text-center mb-14 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.3em] text-[#D4AF37] font-semibold uppercase mb-3">
            <ShoppingBag className="w-3.5 h-3.5" /> Catálogo
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
            A Base do Seu Novo <span className="text-gold-gradient">Padrão de Vida</span>
          </h2>
          <p className="mt-4 text-white/60 text-sm sm:text-base">Matéria-prima selecionada. Preços que cabem no seu projeto. Instalação profissional inclusa sob consulta.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {products.map((p, i) => (
            <motion.article
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.08 }}
              className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] hover:border-[#D4AF37]/40 transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-white/[0.06] to-black/40 p-4 sm:p-5">
                <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-contain p-4 sm:p-5 group-hover:scale-[1.03] transition-transform duration-700" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#0B132B]/80 backdrop-blur border border-[#D4AF37]/30 text-[10px] tracking-widest uppercase text-[#D4AF37] font-semibold">
                  Em Destaque
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="font-display font-bold text-lg sm:text-xl leading-tight mb-2">{p.title}</h3>
                <p className="text-sm text-white/65 leading-relaxed mb-5 flex-1">{p.desc}</p>
                <div className="flex items-end justify-between gap-3 mb-4">
                  <div>
                    <div className="text-[10px] tracking-widest uppercase text-white/50 font-semibold">A partir de</div>
                    <div className="font-display text-2xl sm:text-3xl font-black text-gold-gradient leading-none">
                      {p.price}<span className="text-sm text-white/60 font-medium">{p.unit}</span>
                    </div>
                  </div>
                </div>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-gradient-to-r from-[#E8C458] to-[#D4AF37] text-[#0B132B] font-bold text-sm hover:scale-[1.02] transition-transform shadow-lg shadow-[#D4AF37]/10"
                >
                  <MessageCircle className="w-4 h-4" /> Comprar via WhatsApp
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ─────────────── GALLERY ─────────────── */
function Gallery() {
  const shots = [
    { src: salaImg.url, label: "Sala ampla · piso vinílico premium" },
    { src: transformacoesImg.url, label: "Ambientes acolhedores" },
    { src: beneficiosImg.url, label: "Alto padrão · valorização do imóvel" },
  ];
  return (
    <section id="transformacoes" className="py-20 sm:py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div {...fadeUp} className="text-center mb-14 max-w-3xl mx-auto">
          <div className="text-xs tracking-[0.3em] text-[#D4AF37] font-semibold uppercase mb-3">Transformações Reais</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
            Cada Projeto, uma <span className="text-gold-gradient">Prova de Excelência</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {shots.map((s, i) => (
            <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }} className="group relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]">
              <img src={s.src} alt={s.label} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── TESTIMONIALS ─────────────── */
function Testimonials() {
  const testimonials = [
    { name: "Cristiane Schell Gabriel", when: "há 1 mês", text: "A minha experiência com a empresa foi excelente. Higor é prestativo e muito solícito antes, durante e pós atendimento. O instalador foi extremamente detalhista, o trabalho ficou impecável. Em breve farei outros espaços da minha casa." },
    { name: "Mariana Fuganti", when: "Local Guide · há 3 meses", text: "Minha experiência com a Connection foi ótima. Tive contato através do Higor, que foi super prestativo, ágil e solícito. Recomendo, e caso venha a fazer colocação de piso novamente em Londrina e região, com certeza contratarei novamente." },
    { name: "Ana Carolina Moriyama", when: "há 8 meses", text: "O profissional foi pontual, realizou serviço de excelente qualidade e deixou o apartamento limpo. Higor sempre responde às mensagens com rapidez e passa bastante confiança quanto ao resultado do trabalho. Super indico!" },
    { name: "Marcos Paulo Capellini", when: "há 1 ano", text: "Atendimento rápido, material de qualidade, serviço excelente, no prazo e horário marcado. Show!" },
    { name: "Allan Oliveira", when: "há 5 meses", text: "Muito atenciosos e com o trabalho impecável. Indico de olho fechado." },
  ];
  const badges = [
    { icon: Clock, label: "Pontualidade" },
    { icon: ShieldCheck, label: "Trabalho impecável" },
    { icon: Sparkles, label: "Limpeza e organização" },
  ];
  return (
    <section className="py-20 sm:py-28 bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div {...fadeUp} className="text-center mb-12">
          <div className="text-xs tracking-[0.3em] text-[#D4AF37] font-semibold uppercase mb-3">Prova Social</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            O Que Dizem <span className="text-gold-gradient">Nossos Clientes</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[1,2,3,4,5].map((i) => <Star key={i} className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]" />)}
          </div>
          <p className="text-white/60 text-sm">Avaliações reais no Google — Connection Casa e Acabamentos</p>
        </motion.div>

        <motion.div {...fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-5xl mx-auto mb-12">
          {[
            { src: reviewCristiane.url, alt: "Avaliação Google 5 estrelas — Cristiane Schell Gabriel" },
            { src: reviewMariana.url, alt: "Avaliação Google 5 estrelas — Mariana Fuganti (Local Guide)" },
            { src: reviewMarcos.url, alt: "Avaliação Google 5 estrelas — Marcos Paulo Capellini" },
            { src: reviewAllan.url, alt: "Avaliação Google 5 estrelas — Allan Oliveira" },
          ].map((r, i) => (
            <div key={i} className="rounded-2xl border border-[#D4AF37]/20 shadow-2xl shadow-black/40 bg-white p-3 sm:p-4 flex items-center justify-center">
              <img src={r.src} alt={r.alt} className="w-full h-auto object-contain rounded-lg block" />
            </div>
          ))}
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {badges.map((b, i) => (
            <div key={i} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25">
              <b.icon className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-sm text-white/85 font-medium">{b.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="rounded-2xl p-6 bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/10 hover:border-[#D4AF37]/40 transition-colors">
              <div className="flex items-center gap-1 mb-3">
                {[1,2,3,4,5].map((s) => <Star key={s} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />)}
              </div>
              <p className="text-sm text-white/80 leading-relaxed mb-5">"{t.text}"</p>
              <div className="pt-4 border-t border-white/10">
                <div className="font-display font-bold text-sm">{t.name}</div>
                <div className="text-xs text-white/50">{t.when}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── FINAL CTA ─────────────── */
function FinalCTA() {
  return (
    <section id="contato" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B] via-[#050814] to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.15)_0%,_transparent_60%)]" />
      <motion.div {...fadeUp} className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
          Pronto para dar o passo<br />
          que o seu <span className="text-gold-gradient">lar merece?</span>
        </h2>
        <p className="text-base sm:text-lg text-white/70 mb-10 max-w-2xl mx-auto">
          Fale diretamente com o nosso especialista <span className="text-white font-semibold">Higor Yoshii</span> e agende a sua consultoria sem compromisso.
        </p>
        <a href={WHATSAPP} target="_blank" rel="noopener" className="pulse-gold inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-5 sm:py-6 rounded-full bg-gradient-to-r from-[#E8C458] via-[#D4AF37] to-[#A9871F] text-[#0B132B] font-black text-base sm:text-xl hover:scale-[1.03] transition-transform">
          <MessageCircle className="w-6 h-6" />
          Solicitar Orçamento via WhatsApp
        </a>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/60">
          <Phone className="w-4 h-4 text-[#D4AF37]" /> +55 43 99926-7828
        </div>
      </motion.div>
    </section>
  );
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030510] py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E8C458] to-[#A9871F] grid place-items-center">
              <span className="font-display font-black text-[#0B132B]">C</span>
            </div>
            <div>
              <div className="font-display font-black text-sm tracking-widest">CONNECTION</div>
              <div className="text-[10px] tracking-[0.3em] text-[#D4AF37]">ACABAMENTOS</div>
            </div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed max-w-xs">Qualidade que você vê. Confiança que permanece. Pisos, painéis e portas em Londrina/PR.</p>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm tracking-widest uppercase text-[#D4AF37] mb-4">Contato</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li><a href={WHATSAPP} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"><Phone className="w-4 h-4 text-[#D4AF37] shrink-0" /> +55 43 99926-7828</a></li>
            <li><a href="mailto:yoshiihigor2@gmail.com" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors break-all"><Mail className="w-4 h-4 text-[#D4AF37] shrink-0" /> yoshiihigor2@gmail.com</a></li>
            <li><a href="https://instagram.com/connection_casa_acabamentos" target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"><Instagram className="w-4 h-4 text-[#D4AF37] shrink-0" /> @connection_casa_acabamentos</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm tracking-widest uppercase text-[#D4AF37] mb-4">Especialista</h4>
          <p className="text-sm text-white/75 leading-relaxed">
            <span className="text-white font-semibold">Higor Yoshii</span><br />
            Consultoria & Administração de Obras<br />
            Londrina · Paraná
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t border-white/5 text-center text-xs text-white/40">
        Connection Casa e Acabamentos © 2026. Qualidade que você vê. Confiança que permanece.
      </div>
    </footer>
  );
}

/* ─────────────── WHATSAPP FLOAT ─────────────── */
function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      className="pulse-green fixed bottom-5 right-5 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] grid place-items-center hover:scale-110 transition-transform"
    >
      <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 sm:w-8 sm:h-8">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
  );
}

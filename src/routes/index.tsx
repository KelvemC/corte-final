import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import {
  Clapperboard,
  Mic,
  Youtube,
  Gamepad2,
  Megaphone,
  Scissors,
  Palette,
  Volume2,
  Sparkles,
  ArrowRight,
  Mail,
  MessageCircle,
} from "lucide-react";
import heroImage from "@/assets/hero-suite.jpg";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import { enviarOrcamento } from "@/services/orcamentoService";
import { SiTiktok } from "react-icons/si";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Editor de Vídeo Freelancer | Especialista em DaVinci Resolve" },
      {
        name: "description",
        content:
          "Edição e color grading profissional em DaVinci Resolve para podcasts, YouTube, conteúdo gamer e comerciais. Peça seu orçamento.",
      },
      { property: "og:title", content: "Editor de Vídeo Freelancer | DaVinci Resolve" },
      {
        property: "og:description",
        content:
          "Edição cinematográfica, color grading e motion para marcas e criadores. Orçamento em até 24h.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categorias = [
  {
    nome: "Podcast",
    icon: Mic,
    desc: "Multicâmera, cortes dinâmicos e legendas que seguram a atenção.",
    video: "https://www.youtube.com/embed/LNmWokP1urM",
  },
  {
    nome: "Quem sou eu?",
    icon: Youtube,
    desc: "Ritmo de retenção, b-roll e sound design pensados no algoritmo.",
    video: "https://www.youtube.com/embed/LqJNplcWfsU",
  },
  {
    nome: "Conteúdo Gamer",
    icon: Gamepad2,
    desc: "Highlights, memes e impacto visual no tempo certo.",
    video: "https://www.youtube.com/embed/GgT8NC5kU0U",
  },
  {
    nome: "Shorts para Redes Sociais",
    icon: SiTiktok,
    desc: "Vídeos curtos com ritmo acelerado, legendas dinâmicas e foco em retenção.",
    video: "https://www.youtube.com/embed/sY3yg3cX0WE" 
  }
];

const servicos = [
  { icon: Scissors, titulo: "Edição narrativa", desc: "Estrutura, ritmo e cortes que sustentam a história do início ao fim." },
  { icon: Palette, titulo: "Color grading", desc: "Look cinematográfico consistente, balanceado em DaVinci Resolve." },
  { icon: Volume2, titulo: "Tratamento de áudio", desc: "Limpeza, mixagem e trilha para um som limpo e profissional." },
  { icon: Sparkles, titulo: "Motion & legendas", desc: "Lower thirds, animações e legendas dinâmicas sob medida." },
];

const processo = [
  { n: "01", t: "Briefing", d: "Entendo objetivo, público e referências do projeto." },
  { n: "02", t: "Organização", d: "Seleção do material, sincronia e montagem do roteiro visual." },
  { n: "03", t: "Edição", d: "Corte, ritmo, motion e sound design no timeline." },
  { n: "04", t: "Color grading", d: "Balanceamento e look final no DaVinci Resolve." },
  { n: "05", t: "Entrega", d: "Revisões incluídas e exportação nos formatos certos." },
];

const contatoSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  projeto: z.string().trim().min(10, "Conte um pouco mais sobre o projeto").max(1000),
});

function Index() {
  const [erros, setErros] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1. Guardamos a referência do formulário AQUI (antes de qualquer await)
    const formElement = e.currentTarget;

    const form = new FormData(formElement);

    const parsed = contatoSchema.safeParse({
      nome: form.get("nome"),
      email: form.get("email"),
      projeto: form.get("projeto"),
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};

      for (const issue of parsed.error.issues) {
        next[String(issue.path[0])] = issue.message;
      }

      setErros(next);
      return;
    }

    setErros({});

    try {
      await enviarOrcamento(
        parsed.data.nome,
        parsed.data.email,
        parsed.data.projeto
      );

      // 2. Usamos a variável salva para resetar o formulário com segurança
      formElement.reset();

      toast.success("Briefing enviado! Respondo em até 24 horas.");

    } catch (error) {
      console.error(error);

      toast.error("Não foi possível enviar seu briefing.");
    }
  }

  return (
    <main className="relative overflow-x-hidden">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:flex sm:justify-between">
          <a href="#topo" className="flex min-w-0 items-center gap-2">
            <Clapperboard className="h-5 w-5 shrink-0 text-primary" />
            <span className="truncate font-display text-sm font-bold tracking-widest uppercase">
              Corte Final
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#sobre" className="transition-colors hover:text-foreground">Sobre</a>
            <a href="#portfolio" className="transition-colors hover:text-foreground">Portfólio</a>
            <a href="#servicos" className="transition-colors hover:text-foreground">Serviços</a>
            <a href="#processo" className="transition-colors hover:text-foreground">Processo</a>
          </div>
          <a
            href="#contato"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-105"
          >
            Orçamento
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="topo" className="relative flex min-h-screen items-center pt-28 pb-20">
        <img
          src={heroImage}
          alt="Estação de edição e color grading com DaVinci Resolve"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background" />
        <div className="glow-bg absolute inset-0" />
        <div className="relative mx-auto w-full max-w-6xl px-5">
          <p className="reveal text-xs font-semibold tracking-[0.35em] text-primary uppercase">
            Editor de vídeo freelancer
          </p>
          <h1 className="reveal mt-6 max-w-4xl text-4xl leading-[1.05] font-extrabold sm:text-6xl lg:text-7xl">
            Cada frame com <span className="text-gradient">peso cinematográfico</span>.
          </h1>
          <p className="reveal mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Edição, color grading e sound design em DaVinci Resolve para criadores e marcas que
            querem vídeos com cara de cinema — e resultado de performance.
          </p>
          <div className="reveal mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform duration-300 hover:scale-105"
            >
              Solicitar orçamento
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#portfolio"
              className="rounded-md border border-border px-7 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              Ver portfólio
            </a>
          </div>
          <dl className="reveal mt-16 grid max-w-2xl grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              ["+80", "vídeos entregues"],
              ["3 anos", "de experiência"],
              ["24h", "para orçamento"],
              ["100%", "revisões incluídas"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-bold text-primary">{v}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="border-t border-border/60 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Sobre</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Um editor obcecado por ritmo e cor
            </h2>
          </div>
          <div className="space-y-5 text-muted-foreground">
            <p>
              Sou editor freelancer especializado em DaVinci Resolve. Trabalho lado a lado com
              criadores, produtoras e marcas para transformar horas de material bruto em vídeos
              claros, envolventes e com identidade visual própria.
            </p>
            <p>
              Meu processo é direto: entender o objetivo do vídeo, respeitar o prazo e entregar um
              corte que já chega pronto para publicar — com áudio tratado, color grading consistente
              e todos os formatos que você precisa.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["DaVinci Resolve", "Fusion", "Fairlight", "Color Grading", "Sound Design"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-4 py-1.5 text-xs text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfólio */}
      <section id="portfolio" className="border-t border-border/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Portfólio</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            Quatro formatos, o mesmo padrão de acabamento
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {categorias.map((c) => (
              <article key={c.nome} className="surface-card overflow-hidden rounded-xl">
                <div className="aspect-video w-full bg-muted">
                  <iframe
                    src={c.video}
                    title={`Portfólio ${c.nome}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <div className="flex items-start gap-4 p-6">
                  <c.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{c.nome}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="border-t border-border/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Serviços</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            Tudo o que o seu vídeo precisa em um só lugar
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((s) => (
              <div key={s.titulo} className="surface-card rounded-xl p-6">
                <s.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-5 text-base font-semibold">{s.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processo */}
      <section id="processo" className="border-t border-border/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Processo</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Do briefing à entrega</h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {processo.map((p) => (
              <li key={p.n} className="bg-card p-6 transition-colors duration-300 hover:bg-accent">
                <span className="font-display text-3xl font-extrabold text-primary/60">{p.n}</span>
                <h3 className="mt-4 text-base font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DaVinci */}
      <section className="relative border-t border-border/60 py-24">
        <div className="glow-bg absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              Ferramenta principal
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              DaVinci Resolve Studio, de ponta a ponta
            </h2>
            <p className="mt-5 text-muted-foreground">
              O mesmo software usado em produções de cinema e streaming. Edição, color grading,
              efeitos no Fusion e mixagem no Fairlight acontecem em um único fluxo — sem perda de
              qualidade entre etapas e com controle total sobre a imagem final.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Color grading em nós, com LUTs e looks personalizados",
                "Workflow em alta resolução até 4K/HDR",
                "Áudio profissional no Fairlight, sem plugins extras",
                "Projetos organizados e arquivados para futuras versões",
              ].map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={heroImage}
            alt="Suite de color grading rodando DaVinci Resolve"
            width={1600}
            height={1008}
            loading="lazy"
            className="w-full rounded-xl border border-border object-cover shadow-[var(--shadow-elegant)]"
          />
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="border-t border-border/60 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Contato</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Vamos montar o seu próximo vídeo</h2>
            <p className="mt-5 text-muted-foreground">
              Conte o formato, a duração e o prazo. Envio um orçamento com escopo detalhado em até
              24 horas úteis.
            </p>
            <a
              href="mailto:kelvemcif@gmail.com"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              <Mail className="h-4 w-4" />
              kelvemcif@gmail.com
            </a>
          </div>
          <form onSubmit={onSubmit} className="surface-card space-y-5 rounded-xl p-6 sm:p-8">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome</Label>
              <Input id="nome" name="nome" maxLength={100} placeholder="Seu nome" />
              {erros['nome'] && <p className="text-xs text-destructive">{erros['nome']}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" name="email" type="email" maxLength={255} placeholder="nome@gmail.com" />
              {erros['email'] && <p className="text-xs text-destructive">{erros['email']}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="projeto">Sobre o projeto</Label>
              <Textarea
                id="projeto"
                name="projeto"
                rows={5}
                maxLength={1000}
                placeholder="Formato, duração, prazo e referências"
              />
              {erros['projeto'] && <p className="text-xs text-destructive">{erros['projeto']}</p>}
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.02]"
            >
              Pedir orçamento
            </button>
          </form>
        </div>
      </section>

      <a
        href="https://wa.me/5587991782379"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar comigo no WhatsApp"
        className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-50 inline-flex min-h-14 items-center gap-3 rounded-full bg-whatsapp px-5 py-3 font-semibold text-whatsapp-foreground shadow-xl transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-whatsapp motion-reduce:transition-none sm:right-8"
      >
        <MessageCircle aria-hidden="true" className="h-6 w-6 shrink-0" />
        <span>WhatsApp</span>
      </a>

      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 text-xs text-muted-foreground">
          <span className="font-display font-bold tracking-widest uppercase">Corte Final</span>
          <span>Edição de vídeo e color grading em DaVinci Resolve</span>
        </div>
      </footer>
    </main>
  );
}

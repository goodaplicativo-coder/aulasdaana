import { ArrowDown, CheckCircle2, Clock, PhoneCall, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroAndHowItWorksProps {
  onOpenGuidance: () => void;
  onScrollToSchedule: () => void;
}

const HERO_CHECKS = [
  "100% Focado em seu Resultado",
  "Metodologia 100% Comprovado",
  "Professora dedicada",
  "Foco na sua dificuldade",
];


export function HeroAndHowItWorks({ onOpenGuidance, onScrollToSchedule }: HeroAndHowItWorksProps) {
  return (
    <>
      <section id="inicio" className="relative overflow-hidden border-b border-border/70 bg-grid-scientific">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Badge
              variant="outline"
              className="mb-5 inline-flex items-center gap-1.5 rounded-full border-primary/25 bg-math-soft px-3.5 py-1 text-xs font-semibold text-math-foreground"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Aula experimental gratuita
            </Badge>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Agende sua aula gratuita de Exatas.
            </h1>

            <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-foreground sm:text-xl">
              Do dever de casa ao ENEM: o futuro do seu filho começa aqui.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Domine <span className="font-semibold text-math-foreground">Matemática</span>,{" "}
              <span className="font-semibold text-chemistry-foreground">Química</span> e{" "}
              <span className="font-semibold text-physics-foreground">Física</span> com uma única
              professora especialista, em aulas particulares 100% personalizadas para o seu ritmo.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {HERO_CHECKS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={onScrollToSchedule}
                className="h-12 rounded-xl px-6 text-base font-semibold shadow-cta"
              >
                Escolher minha aula gratuita
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card-soft sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-math-soft text-primary">
                  <PhoneCall className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  15 min · Telefone ou WhatsApp
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-foreground">
                Orientação Pedagógica Gratuita
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Não sabe por onde começar? Converse por 15 minutos com nossa coordenação para
                mapear as dificuldades em <strong>reforço escolar, ENEM, vestibulares ou ensino superior</strong>.
              </p>

              <a href="tel:+5512981207619" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline" aria-label="Ligar para (12) 98120-7619">
                <PhoneCall className="h-4 w-4" />
                (12) 98120-7619
              </a>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg border border-math/20 bg-math-soft px-2.5 py-1 text-xs font-semibold text-math-foreground">
                  Matemática
                </span>
                <span className="rounded-lg border border-chemistry/20 bg-chemistry-soft px-2.5 py-1 text-xs font-semibold text-chemistry-foreground">
                  Química
                </span>
                <span className="rounded-lg border border-physics/20 bg-physics-soft px-2.5 py-1 text-xs font-semibold text-physics-foreground">
                  Física
                </span>
              </div>

              <Button
                onClick={onOpenGuidance}
                variant="outline"
                className="mt-6 h-11 w-full rounded-xl border-primary/30 font-semibold text-primary hover:bg-math-soft hover:text-primary"
              >
                Agendar orientação
              </Button>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
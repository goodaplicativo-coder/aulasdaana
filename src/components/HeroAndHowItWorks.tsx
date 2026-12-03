import { BookOpen, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/platform-data";
import { Badge } from "@/components/ui/badge";

const HERO_CHECKS = [
  "100% Focado em seu Resultado",
  "Metodologia 100% Comprovado",
  "Professora dedicada",
  "Foco na sua dificuldade",
];


export function HeroAndHowItWorks({ onOpenPlans }: { onOpenPlans: () => void }) {
  return (
    <>
      <section id="inicio" className="relative overflow-hidden border-b border-border/70 bg-grid-scientific">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-12">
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

            <div className="mt-8 flex justify-center">
              <a
                href={buildWhatsAppUrl("Olá! Gostaria de agendar minha aula experimental gratuita de Exatas.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-md transition-colors hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5" />
                Agendar aula experimental pelo WhatsApp
              </a>
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={onOpenPlans}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 text-base font-bold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <BookOpen className="h-5 w-5" />
                Conhecer os planos
              </button>
            </div>

          </div>

        </div>
      </section>

    </>
  );
}
import { ArrowRight, CalendarClock, ClipboardCheck, Compass, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SchedulingAndDiagnosticProps {
  onOpenProfile: () => void;
  onOpenFirstSlot: () => void;
  onOpenQuiz: () => void;
  onOpenDiagnostic: () => void;
}

export function SchedulingAndDiagnostic({
  onOpenProfile,
  onOpenFirstSlot,
  onOpenQuiz,
  onOpenDiagnostic,
}: SchedulingAndDiagnosticProps) {
  return (
    <>
      <section id="como-agendar" className="border-y border-border/70 bg-surface py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Como você prefere agendar?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Escolha o caminho mais prático para marcar sua aula experimental gratuita de 1 hora.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <button
              type="button"
              onClick={onOpenProfile}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-background p-6 text-left shadow-card-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-math/50"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-math-soft text-math-foreground">
                  <UserCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Conhecer a professora
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Veja a formação, as três matérias e a didática da professora que vai acompanhar
                  você do diagnóstico ao dia da prova.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Ver o perfil
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenFirstSlot}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-background p-6 text-left shadow-card-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-chemistry/50"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-chemistry-soft text-chemistry-foreground">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Primeiro horário livre
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Informe a matéria, o dia e o horário que funcionam para você e a professora
                  confirma a disponibilidade na hora.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-chemistry-foreground">
                Escolher dia e hora
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenQuiz}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-background p-6 text-left shadow-card-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-physics/50"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-physics-soft text-physics-foreground">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Monte seu plano de estudo
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Responda 3 perguntas rápidas sobre matéria, objetivo e para quem é a aula para
                  receber o plano de estudos indicado.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-physics-foreground">
                Fazer quiz de 3 etapas
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/20 bg-math-soft/70 p-6 sm:p-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <ClipboardCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                Teste Diagnóstico de Exatas gratuito
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Opcional antes de agendar: faça um mini-simulado rápido de 3 questões (1 de
                Matemática, 1 de Química e 1 de Física) para avaliar sua base em menos de 2 minutos.
              </p>
            </div>
          </div>
          <Button onClick={onOpenDiagnostic} size="lg" className="shrink-0 rounded-xl font-semibold shadow-cta">
            Fazer mini-simulado
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </>
  );
}
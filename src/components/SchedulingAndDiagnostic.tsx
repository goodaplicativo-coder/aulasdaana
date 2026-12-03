import { ArrowRight, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SchedulingAndDiagnosticProps {
  onOpenDiagnostic: () => void;
}

export function SchedulingAndDiagnostic({ onOpenDiagnostic }: SchedulingAndDiagnosticProps) {
  return (
    <>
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
import { useState } from "react";
import { Calendar, CheckCircle2, ExternalLink, Trash2, XCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DIAGNOSTIC_QUESTIONS,
  PLANS,
  SUBJECT_STYLES,
  type PlanItem,
  type Subject,
} from "@/data/platform-data";
import type { BookedClass } from "@/lib/bookings-storage";

interface DiagnosticModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onScheduleSubject: (subject: Subject) => void;
}

export function DiagnosticModal({
  open,
  onOpenChange,
  onScheduleSubject,
}: DiagnosticModalProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const current = DIAGNOSTIC_QUESTIONS[index];
  const isFinished = answers.length === DIAGNOSTIC_QUESTIONS.length;

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setIndex(0);
      setAnswers([]);
    }
    onOpenChange(next);
  };

  const handleSelectOption = (optionIdx: number) => {
    const nextAnswers = [...answers, optionIdx];
    setAnswers(nextAnswers);
    if (index + 1 < DIAGNOSTIC_QUESTIONS.length) {
      setIndex(index + 1);
    }
  };

  const score = answers.reduce((acc, ans, idx) => {
    const q = DIAGNOSTIC_QUESTIONS[idx];
    return q && ans === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const missedQuestion = DIAGNOSTIC_QUESTIONS.find((q, idx) => answers[idx] !== q.correctIndex);
  const recommendedSubject: Subject = missedQuestion?.subject ?? "Matemática";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Teste Diagnóstico de Exatas</DialogTitle>
          <DialogDescription>
            {isFinished
              ? `Você acertou ${score} de ${DIAGNOSTIC_QUESTIONS.length} questões.`
              : `Questão ${index + 1} de ${DIAGNOSTIC_QUESTIONS.length} · Mini-simulado rápido`}
          </DialogDescription>
        </DialogHeader>

        {!isFinished && current && (
          <div className="space-y-4 pt-1">
            <span
              className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-semibold ${SUBJECT_STYLES[current.subject].badge}`}
            >
              {current.subject}
            </span>
            <p className="text-base font-semibold leading-snug text-foreground">{current.prompt}</p>
            <div className="space-y-2.5">
              {current.options.map((opt, optIdx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(optIdx)}
                  className="flex w-full items-center rounded-xl border border-border bg-background px-4 py-3 text-left text-sm font-medium transition-all hover:border-primary hover:bg-math-soft/50"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {isFinished && (
          <div className="space-y-4 pt-1">
            <div className="space-y-2.5">
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                const correct = answers[idx] === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-border bg-muted/40 p-3 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-foreground">{q.subject}</span>
                      {correct ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-chemistry-foreground">
                          <CheckCircle2 className="h-4 w-4" /> Acertou
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-destructive">
                          <XCircle className="h-4 w-4" /> Ponto a reforçar
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{q.explanation}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIndex(0);
                  setAnswers([]);
                }}
                className="rounded-xl"
              >
                Refazer teste
              </Button>
              <Button
                type="button"
                onClick={() => {
                  handleOpenChange(false);
                  onScheduleSubject(recommendedSubject);
                }}
                className="h-11 flex-1 rounded-xl font-semibold shadow-cta"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar aula de {recommendedSubject}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

interface PlansModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectPlan: (plan: PlanItem) => void;
}

export function PlansModal({ open, onOpenChange, onSelectPlan }: PlansModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            Planos &amp; Pacotes ENEM e Vestibulares 2027
          </DialogTitle>
          <DialogDescription>
            Toque em um plano para escolher e agendar sua aula experimental gratuita.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => onSelectPlan(plan)}
              aria-label={`Escolher o plano ${plan.name}`}
              className={cn(
                "group flex cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all",
                "hover:-translate-y-0.5 hover:shadow-card-soft focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/45",
                plan.highlighted
                  ? "border-primary bg-math-soft/35 shadow-card-soft"
                  : "border-border bg-card hover:border-primary/45",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-primary">{plan.badge}</span>
                <span className="rounded-full bg-chemistry-soft px-2 py-0.5 text-xs font-bold text-chemistry-foreground">
                  {plan.discount}
                </span>
              </span>
              <span className="mt-2 block font-display text-lg font-bold text-foreground">
                {plan.name}
              </span>
              <span className="block text-xs text-muted-foreground">{plan.lessons}</span>
              <span className="mt-4 block font-display text-3xl font-extrabold text-foreground">
                {plan.pricePerLesson}
                <span className="text-sm font-normal text-muted-foreground"> / aula</span>
              </span>
              <span className="mt-4 flex flex-1 flex-col gap-2 text-xs text-muted-foreground">
                {plan.features.map((feat) => (
                  <span key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{feat}</span>
                  </span>
                ))}
              </span>
              <span
                className={cn(
                  "mt-5 w-full rounded-xl font-semibold",
                  buttonVariants({ variant: plan.highlighted ? "default" : "outline" }),
                  "h-11 group-hover:bg-primary group-hover:text-primary-foreground",
                )}
              >
                Testar aula grátis
              </span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface PortalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookings: BookedClass[];
  onCancelBooking: (id: string) => void;
  onScheduleNew: () => void;
}

export function PortalModal({
  open,
  onOpenChange,
  bookings,
  onCancelBooking,
  onScheduleNew,
}: PortalModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Portal do Aluno</DialogTitle>
          <DialogDescription>
            Acompanhe suas aulas experimentais agendadas e acesse o link da sala virtual.
          </DialogDescription>
        </DialogHeader>

        {bookings.length === 0 ? (
          <div className="space-y-4 py-6 text-center">
            <p className="text-sm text-muted-foreground">
              Você ainda não tem aulas agendadas neste navegador.
            </p>
            <Button
              onClick={() => {
                onOpenChange(false);
                onScheduleNew();
              }}
              className="rounded-xl font-semibold shadow-cta"
            >
              Agendar aula gratuita agora
            </Button>
          </div>
        ) : (
          <div className="space-y-3 pt-1">
            {bookings.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-border bg-muted/40 p-4 text-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${SUBJECT_STYLES[item.subject].badge}`}
                    >
                      {item.subject}
                    </span>
                    <h4 className="mt-1.5 font-display font-bold text-foreground">
                      {item.teacherName}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {item.dateLabel} às {item.timeSlot} · {item.audience}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">Assunto: {item.topic}</p>
                    {item.planName && (
                      <p className="mt-1 text-xs font-semibold text-primary">
                        Plano: {item.planName}
                      </p>
                    )}
                  </div>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label="Cancelar agendamento"
                    onClick={() => onCancelBooking(item.id)}
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-3">
                  <Button asChild size="sm" variant="outline" className="h-8 rounded-lg text-xs">
                    <a href={item.meetingLink} target="_blank" rel="noreferrer">
                      Acessar sala virtual (Google Meet)
                      <ExternalLink className="ml-1.5 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
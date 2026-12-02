import { Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  FAQ_ITEMS,
  SUBJECT_STYLES,
  TEACHER,
  type Teacher,
} from "@/data/platform-data";

interface TeacherAndFaqProps {
  onBook: (teacher: Teacher) => void;
}

export function TeacherAndFaq({ onBook }: TeacherAndFaqProps) {
  const firstSlot = TEACHER.timeSlots[0] ?? "09:00";
  const lastSlot = TEACHER.timeSlots[TEACHER.timeSlots.length - 1] ?? "19:00";

  return (
    <>
      <section id="professora" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card-soft lg:col-span-5">
            <img
              src={TEACHER.photo}
              alt={TEACHER.name}
              className="h-full min-h-[320px] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1.5 bg-gradient-to-t from-foreground/80 to-transparent p-4 pt-12">
              {TEACHER.subjects.map((subject) => {
                const style = SUBJECT_STYLES[subject];
                return (
                  <span
                    key={subject}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm ${style.badge}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                    {subject}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card-soft sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Uma professora, as três matérias
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Matemática, Química e Física na mesma lousa, com quem acompanha sua evolução do
              primeiro diagnóstico ao dia da prova.
            </p>

            <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-border bg-muted/40 p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-math-soft text-math-foreground">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">{TEACHER.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-muted-foreground">
                  {TEACHER.credentials}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{TEACHER.bio}</p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {TEACHER.levels.map((level) => (
                <li key={level} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{level}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {TEACHER.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs font-medium text-muted-foreground">
              Aulas ao vivo de {firstSlot} às {lastSlot}, nos próximos 7 dias.
            </p>

            <div className="mt-auto pt-6">
              <Button
                onClick={() => onBook(TEACHER)}
                className="h-11 w-full rounded-xl font-semibold shadow-cta sm:w-auto sm:px-8"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar aula gratuita
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-border/70 bg-surface py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Perguntas Frequentes
            </h2>
            <p className="mt-2 text-muted-foreground">
              Tudo o que você precisa saber antes da sua aula experimental gratuita.
            </p>
          </div>

          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={`faq-${idx}`}
                className="rounded-2xl border border-border bg-background px-5 shadow-xs"
              >
                <AccordionTrigger className="py-4 text-left font-display text-base font-semibold text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

import { useState } from "react";
import { Calendar, GraduationCap } from "lucide-react";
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
  TEACHERS,
  type Subject,
  type Teacher,
} from "@/data/platform-data";

type FilterOption = "Todos" | Subject;
const FILTERS: FilterOption[] = ["Todos", "Matemática", "Química", "Física"];

interface TeachersAndFaqProps {
  onSelectTeacher: (teacher: Teacher) => void;
}

export function TeachersAndFaq({ onSelectTeacher }: TeachersAndFaqProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("Todos");

  const visibleTeachers =
    activeFilter === "Todos" ? TEACHERS : TEACHERS.filter((t) => t.subject === activeFilter);

  return (
    <>
      <section id="professores" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Escolha seu Professor
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Especialistas selecionados pela formação acadêmica e didática clara na lousa digital.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar professores por disciplina"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card p-1.5 shadow-xs"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const activeClass =
                filter === "Todos"
                  ? "bg-foreground text-primary-foreground shadow-sm"
                  : SUBJECT_STYLES[filter].activeTab;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                    isActive ? activeClass : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTeachers.map((teacher) => {
            const style = SUBJECT_STYLES[teacher.subject];
            return (
              <article
                key={teacher.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card-soft transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span
                    className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm ${style.badge}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                    {teacher.subject}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-foreground">{teacher.name}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-xs font-medium text-muted-foreground">
                    <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{teacher.credentials}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {teacher.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {teacher.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-lg border px-2.5 py-0.5 text-xs font-medium ${style.badge}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <Button
                      onClick={() => onSelectTeacher(teacher)}
                      className="h-11 w-full rounded-xl font-semibold shadow-cta"
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Agendar aula gratuita
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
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
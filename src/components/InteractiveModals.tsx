import { useMemo, useState } from "react";
import { ArrowRight, Calendar, CheckCircle2, Clock, MessageCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LEVEL_PLANS,
  STUDENT_LEVELS,
  SUBJECTS,
  SUBJECT_STYLES,
  TEACHER,
  WHATSAPP_NUMBER,
  getNext7Days,
  type StudentLevel,
  type Subject,
  type Teacher,
} from "@/data/platform-data";
import { saveGuidanceRequest } from "@/lib/bookings-storage";

interface GuidanceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GuidanceModal({ open, onOpenChange }: GuidanceModalProps) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState<Subject>("Matemática");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const resetAndClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSubmitted(false);
      setError("");
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Informe seu nome.");
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 10) {
      setError("Informe um WhatsApp válido com DDD.");
      return;
    }
    setError("");
    saveGuidanceRequest({
      id: `gd-${Date.now()}`,
      name: name.trim(),
      subject,
      whatsapp: whatsapp.trim(),
      createdAt: new Date().toISOString(),
    });
    setSubmitted(true);
    toast.success("Orientação pedagógica solicitada!");
  };

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Orientação Pedagógica Gratuita</DialogTitle>
          <DialogDescription>
            Conversa rápida de 15 minutos por telefone ou WhatsApp para mapear suas dificuldades.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="space-y-4 py-3 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-chemistry-soft text-chemistry-foreground">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="text-sm text-muted-foreground">
              Seu pedido foi registrado, <strong>{name}</strong>! Para avisar a coordenação sobre seu
              interesse em <strong>{subject}</strong>, envie os dados pelo WhatsApp.
            </p>
            <Button asChild className="w-full rounded-xl font-semibold">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Olá! Solicito uma orientação pedagógica gratuita. Nome: ${name.trim()}. Matéria: ${subject}. Meu WhatsApp: ${whatsapp.trim()}.`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Enviar pedido para a coordenação
              </a>
            </Button>
            <Button onClick={() => resetAndClose(false)} variant="outline" className="w-full rounded-xl font-semibold">
              Fechar
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <div>
              <Label htmlFor="guidance-name">Nome</Label>
              <Input
                id="guidance-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                className="mt-1.5 rounded-xl"
              />
            </div>

            <div>
              <Label>Matéria de interesse</Label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {SUBJECTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSubject(item)}
                    className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                      subject === item
                        ? SUBJECT_STYLES[item].activeTab
                        : "border-border bg-background text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="guidance-whatsapp">WhatsApp</Label>
              <Input
                id="guidance-whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="(11) 99999-9999"
                className="mt-1.5 rounded-xl"
              />
            </div>

            {error && <p className="text-sm font-medium text-destructive">{error}</p>}

            <Button type="submit" className="h-11 w-full rounded-xl font-semibold shadow-cta">
              Solicitar conversa de 15 min
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

interface FirstSlotModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProceedBooking: (
    teacher: Teacher,
    subject: Subject,
    dateIso: string,
    timeSlot: string,
  ) => void;
}

export function FirstSlotModal({ open, onOpenChange, onProceedBooking }: FirstSlotModalProps) {
  const days = useMemo(() => getNext7Days(), []);
  const [subject, setSubject] = useState<Subject>("Matemática");
  const [dateIso, setDateIso] = useState(days[0]?.iso ?? "");
  const [timeSlot, setTimeSlot] = useState(TEACHER.timeSlots[0] ?? "09:00");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Primeiro horário livre</DialogTitle>
          <DialogDescription>
            Escolha matéria, dia e horário. A {TEACHER.name} confirma a disponibilidade na hora.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-1">
          <div>
            <Label>Matéria</Label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {SUBJECTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSubject(item)}
                  className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                    subject === item
                      ? SUBJECT_STYLES[item].activeTab
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label>Dia</Label>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {days.slice(0, 4).map((day) => (
                <button
                  key={day.iso}
                  type="button"
                  onClick={() => setDateIso(day.iso)}
                  className={`rounded-xl border py-2 text-center text-xs font-semibold transition-all ${
                    dateIso === day.iso
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <div>{day.weekdayShort}</div>
                  <div className="text-sm font-bold">{day.dayNumber}/{day.monthShort}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label>Horário</Label>
            <div className="mt-1.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {TEACHER.timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTimeSlot(slot)}
                  className={`flex items-center justify-center gap-1 rounded-xl border py-2 text-xs font-semibold transition-all ${
                    timeSlot === slot
                      ? "border-primary bg-math-soft text-math-foreground"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-3">
            <img
              src={TEACHER.photo}
              alt={TEACHER.name}
              className="h-11 w-11 rounded-xl object-cover object-top"
            />
            <div className="min-w-0 text-xs">
              <p className="font-semibold text-foreground">Sua professora:</p>
              <p className="truncate text-muted-foreground">
                {TEACHER.name} · {TEACHER.credentials}
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onProceedBooking(TEACHER, subject, dateIso, timeSlot);
            }}
            className="h-11 w-full rounded-xl font-semibold shadow-cta"
          >
            Continuar agendamento
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface TeacherQuizModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBookRecommended: (teacher: Teacher, subject: Subject, audience: string) => void;
}

export function TeacherQuizModal({
  open,
  onOpenChange,
  onBookRecommended,
}: TeacherQuizModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [subject, setSubject] = useState<Subject>("Matemática");
  const [level, setLevel] = useState<StudentLevel>("ENEM e Vestibulares");
  const [audience, setAudience] = useState("Para mim");

  const handleOpenChange = (next: boolean) => {
    if (!next) setStep(1);
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Monte seu plano de estudo</DialogTitle>
          <DialogDescription>
            {step <= 3 ? `Etapa ${step} de 3` : "Encontramos o plano ideal para você!"}
          </DialogDescription>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-3 pt-1">
            <p className="text-sm font-semibold text-foreground">1. Qual matéria você precisa?</p>
            {SUBJECTS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setSubject(item);
                  setStep(2);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left text-sm font-semibold transition-all hover:border-primary hover:bg-math-soft/50"
              >
                <span>{item}</span>
                <ArrowRight className="h-4 w-4 text-primary" />
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 pt-1">
            <p className="text-sm font-semibold text-foreground">2. Qual é o seu nível/objetivo?</p>
            {STUDENT_LEVELS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setLevel(item);
                  setStep(3);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left text-sm font-semibold transition-all hover:border-primary hover:bg-math-soft/50"
              >
                <span>{item}</span>
                <ArrowRight className="h-4 w-4 text-primary" />
              </button>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={() => setStep(1)}>
              Voltar
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 pt-1">
            <p className="text-sm font-semibold text-foreground">3. Para quem é a aula?</p>
            {["Para mim", "Para meu filho(a)"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setAudience(item === "Para meu filho(a)" ? "Para meu filho ou filha" : "Para mim");
                  setStep(4);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left text-sm font-semibold transition-all hover:border-primary hover:bg-math-soft/50"
              >
                <span>{item}</span>
                <ArrowRight className="h-4 w-4 text-primary" />
              </button>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={() => setStep(2)}>
              Voltar
            </Button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 pt-1">
            <div className="rounded-2xl border border-primary/25 bg-math-soft/40 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Plano indicado para {subject} · {level}
              </div>
              <div className="mt-3 flex items-center gap-3.5">
                <img
                  src={TEACHER.photo}
                  alt={TEACHER.name}
                  className="h-16 w-16 rounded-2xl object-cover object-top"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {TEACHER.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{TEACHER.credentials}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {LEVEL_PLANS[level]}
              </p>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="rounded-xl">
                Refazer
              </Button>
              <Button
                type="button"
                onClick={() => {
                  handleOpenChange(false);
                  onBookRecommended(TEACHER, subject, audience);
                }}
                className="h-11 flex-1 rounded-xl font-semibold shadow-cta"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar aula gratuita
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
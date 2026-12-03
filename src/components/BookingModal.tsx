import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, CheckCircle2, Clock, Copy, ExternalLink, Video } from "lucide-react";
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
  SUBJECT_STYLES,
  buildGoogleCalendarUrl,
  getNext7Days,
  type Subject,
  type Teacher,
} from "@/data/platform-data";
import type { BookedClass } from "@/lib/bookings-storage";

interface BookingModalProps {
  teacher: Teacher | null;
  initialSubject?: Subject | undefined;
  initialDateIso?: string | undefined;
  initialTimeSlot?: string | undefined;
  initialAudience?: string | undefined;
  initialPlan?: string | undefined;
  onClose: () => void;
  onConfirmBooking: (booking: BookedClass) => void;
}

const AUDIENCE_OPTIONS = ["Para mim", "Para meu filho ou filha", "Outra pessoa"];

export function BookingModal({
  teacher,
  initialSubject,
  initialDateIso,
  initialTimeSlot,
  initialAudience,
  initialPlan,
  onClose,
  onConfirmBooking,
}: BookingModalProps) {
  const days = useMemo(() => getNext7Days(), []);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [subject, setSubject] = useState<Subject>(initialSubject ?? "Matemática");
  const [selectedDateIso, setSelectedDateIso] = useState(days[0]?.iso ?? "");
  const [selectedTime, setSelectedTime] = useState("");
  const [audience, setAudience] = useState("Para mim");
  const [topic, setTopic] = useState("");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState<BookedClass | null>(null);

  useEffect(() => {
    if (!teacher) return;
    const dateToUse = initialDateIso || days[0]?.iso || "";
    const timeToUse = initialTimeSlot || teacher.timeSlots[0] || "14:00";
    setSelectedDateIso(dateToUse);
    setSelectedTime(timeToUse);
    setAudience(initialAudience || "Para mim");
    setTopic("");
    setStudentName("");
    setEmail("");
    setWhatsapp("");
    setErrorMsg("");
    setConfirmedBooking(null);
    setSubject(initialSubject ?? "Matemática");
    setStep(initialDateIso && initialTimeSlot ? 2 : 1);
  }, [teacher, initialSubject, initialDateIso, initialTimeSlot, initialAudience, days]);

  if (!teacher) return null;

  const style = SUBJECT_STYLES[subject];
  const selectedDay = days.find((d) => d.iso === selectedDateIso) ?? days[0];

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = studentName.trim();
    const trimmedEmail = email.trim();
    const trimmedWhats = whatsapp.replace(/\D/g, "");

    if (trimmedName.length < 3) {
      setErrorMsg("Informe seu nome completo para confirmar o agendamento.");
      return;
    }
    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setErrorMsg("Informe um e-mail válido para receber o link da sala.");
      return;
    }
    if (trimmedWhats.length < 10) {
      setErrorMsg("Informe um número de WhatsApp válido com DDD.");
      return;
    }

    setErrorMsg("");
    const roomCode = `${subject.slice(0, 3).toLowerCase()}-${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 5)}`;
    const booking: BookedClass = {
      id: `bk-${Date.now()}`,
      teacherId: teacher.id,
      teacherName: teacher.name,
      subject,
      dateIso: selectedDateIso,
      dateLabel: selectedDay?.fullLabel ?? selectedDateIso,
      timeSlot: selectedTime,
      audience,
      topic: topic.trim() || "Revisão geral e diagnóstico",
      ...(initialPlan ? { planName: initialPlan } : {}),
      studentName: trimmedName,
      email: trimmedEmail,
      whatsapp: whatsapp.trim(),
      meetingLink: `https://meet.google.com/${roomCode}`,
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(booking);
    setConfirmedBooking(booking);
    setStep(3);
    toast.success("Aula experimental gratuita confirmada!");
  };

  return (
    <Dialog open={Boolean(teacher)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3.5">
            <img
              src={teacher.photo}
              alt={teacher.name}
              className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-border"
            />
            <div className="text-left">
              <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}>
                {subject}
              </span>
              <DialogTitle className="mt-1 font-display text-lg font-bold">
                {teacher.name}
              </DialogTitle>
              <DialogDescription className="text-xs">{teacher.credentials}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex items-center gap-2 pt-1 text-xs font-semibold text-muted-foreground">
          <span className={step >= 1 ? "text-primary" : ""}>1. Data e hora</span>
          <span>/</span>
          <span className={step >= 2 ? "text-primary" : ""}>2. Seus dados</span>
          <span>/</span>
          <span className={step === 3 ? "text-primary" : ""}>3. Confirmação</span>
        </div>

        {initialPlan && (
          <div className="mt-1 flex items-center gap-2 rounded-xl border border-primary/25 bg-math-soft/60 px-3 py-2 text-xs font-semibold text-math-foreground">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Plano escolhido: {initialPlan}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5 pt-2">
            <div>
              <Label className="text-sm font-semibold">Matéria da aula</Label>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {teacher.subjects.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSubject(item)}
                    className={`rounded-xl border py-2.5 text-xs font-semibold transition-all ${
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
              <Label className="text-sm font-semibold">Escolha o dia (próximos 7 dias)</Label>
              <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {days.map((day) => {
                  const active = day.iso === selectedDateIso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDateIso(day.iso)}
                      className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-all ${
                        active
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <span className="text-[11px] uppercase opacity-80">{day.weekdayShort}</span>
                      <span className="font-display text-base font-bold">{day.dayNumber}</span>
                      <span className="text-[11px] opacity-80">{day.monthShort}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <Label className="text-sm font-semibold">Horários disponíveis (duração: 1h)</Label>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {teacher.timeSlots.map((slot) => {
                  const active = slot === selectedTime;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`flex items-center justify-center gap-1 rounded-xl border py-2.5 text-sm font-semibold transition-all ${
                        active
                          ? "border-primary bg-math-soft text-math-foreground"
                          : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              type="button"
              onClick={() => setStep(2)}
              className="h-11 w-full rounded-xl font-semibold shadow-cta"
            >
              Continuar para seus dados
            </Button>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleFinish} className="space-y-4 pt-2">
            <div className="flex items-center justify-between rounded-xl border border-border bg-muted/60 px-3.5 py-2.5 text-sm">
              <span className="font-medium text-foreground">
                {subject} · {selectedDay?.fullLabel} às <strong>{selectedTime}</strong>
              </span>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-primary underline underline-offset-4"
              >
                Alterar
              </button>
            </div>

            <div>
              <Label className="text-sm font-semibold">Para quem é a aula?</Label>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {AUDIENCE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAudience(option)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      audience === option
                        ? "border-primary bg-math-soft text-math-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="booking-topic">
                Qual assunto específico quer revisar? <span className="text-muted-foreground">(opcional)</span>
              </Label>
              <Input
                id="booking-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder='Ex: "Funções", "Estequiometria", "Cinemática"'
                className="mt-1.5 rounded-xl"
              />
            </div>

            <div>
              <Label htmlFor="booking-name">Nome completo</Label>
              <Input
                id="booking-name"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Seu nome completo"
                className="mt-1.5 rounded-xl"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="booking-email">E-mail</Label>
                <Input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="mt-1.5 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="booking-whatsapp">WhatsApp</Label>
                <Input
                  id="booking-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="mt-1.5 rounded-xl"
                />
              </div>
            </div>

            {errorMsg && <p className="text-sm font-medium text-destructive">{errorMsg}</p>}

            <div className="flex gap-2.5 pt-1">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="rounded-xl">
                Voltar
              </Button>
              <Button type="submit" className="h-11 flex-1 rounded-xl font-semibold shadow-cta">
                Confirmar aula gratuita
              </Button>
            </div>
          </form>
        )}

        {step === 3 && confirmedBooking && (
          <div className="space-y-4 pt-2 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-chemistry-soft text-chemistry-foreground">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Aula experimental confirmada!
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Simulação de envio concluída para <strong>{confirmedBooking.email}</strong> e{" "}
                <strong>{confirmedBooking.whatsapp}</strong>.
              </p>
            </div>

            <div className="space-y-2 rounded-2xl border border-border bg-muted/50 p-4 text-left text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Data e hora</span>
                <span className="font-semibold text-foreground">
                  {confirmedBooking.dateLabel} · {confirmedBooking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Assunto</span>
                <span className="font-semibold text-foreground">{confirmedBooking.topic}</span>
              </div>
              {confirmedBooking.planName && (
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Plano</span>
                  <span className="font-semibold text-foreground">
                    {confirmedBooking.planName}
                  </span>
                </div>
              )}
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-primary/20 bg-card px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <Video className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate text-xs font-medium text-foreground">
                    {confirmedBooking.meetingLink} (Meet + Lousa)
                  </span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    void navigator.clipboard?.writeText(confirmedBooking.meetingLink);
                    toast.success("Link da sala copiado!");
                  }}
                  className="h-7 px-2 text-xs"
                >
                  <Copy className="mr-1 h-3.5 w-3.5" />
                  Copiar
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button asChild variant="outline" className="h-11 flex-1 rounded-xl font-semibold">
                <a
                  href={buildGoogleCalendarUrl({
                    teacherName: confirmedBooking.teacherName,
                    subject: confirmedBooking.subject,
                    dateIso: confirmedBooking.dateIso,
                    timeSlot: confirmedBooking.timeSlot,
                    meetingLink: confirmedBooking.meetingLink,
                  })}
                  target="_blank"
                  rel="noreferrer"
                >
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  Adicionar ao calendário
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </a>
              </Button>
              <Button onClick={onClose} className="h-11 flex-1 rounded-xl font-semibold">
                Concluir
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
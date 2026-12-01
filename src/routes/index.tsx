import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { TopBarAndNavbar } from "@/components/TopBarAndNavbar";
import { HeroAndHowItWorks } from "@/components/HeroAndHowItWorks";
import { SchedulingAndDiagnostic } from "@/components/SchedulingAndDiagnostic";
import { TeachersAndFaq } from "@/components/TeachersAndFaq";
import { BookingModal } from "@/components/BookingModal";
import {
  FirstSlotModal,
  GuidanceModal,
  TeacherQuizModal,
} from "@/components/InteractiveModals";
import {
  DiagnosticModal,
  PlansModal,
  PortalModal,
} from "@/components/DiagnosticAndPortalModals";
import { FooterAndWhatsApp } from "@/components/FooterAndWhatsApp";
import {
  BRAND_NAME,
  TEACHERS,
  type Subject,
  type Teacher,
} from "@/data/platform-data";
import {
  loadBookings,
  removeBooking,
  saveBooking,
  type BookedClass,
} from "@/lib/bookings-storage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND_NAME} — Aulas Particulares Online de Matemática, Química e Física` },
      {
        name: "description",
        content:
          "Agende sua aula experimental gratuita de 1 hora em Matemática, Química ou Física com professores especialistas e lousa digital interativa.",
      },
      {
        property: "og:title",
        content: `${BRAND_NAME} — Agende sua aula gratuita de Exatas`,
      },
      {
        property: "og:description",
        content:
          "Aulas particulares e reforço escolar 100% online de Matemática, Química e Física com professores exclusivos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface ActiveBookingState {
  teacher: Teacher;
  dateIso?: string;
  timeSlot?: string;
  audience?: string;
}

function Index() {
  const [bookings, setBookings] = useState<BookedClass[]>([]);
  const [activeBooking, setActiveBooking] = useState<ActiveBookingState | null>(null);
  const [guidanceOpen, setGuidanceOpen] = useState(false);
  const [firstSlotOpen, setFirstSlotOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [plansOpen, setPlansOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  useEffect(() => {
    setBookings(loadBookings());
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScheduleForSubject = (subject: Subject) => {
    const teacher = TEACHERS.find((t) => t.subject === subject) ?? TEACHERS[0];
    if (teacher) {
      setActiveBooking({ teacher });
    }
  };

  const handleConfirmBooking = (booking: BookedClass) => {
    setBookings(saveBooking(booking));
  };

  const handleCancelBooking = (id: string) => {
    setBookings(removeBooking(id));
    toast.info("Agendamento removido do Portal do Aluno.");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBarAndNavbar
        bookingsCount={bookings.length}
        onOpenPlans={() => setPlansOpen(true)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenGuidance={() => setGuidanceOpen(true)}
      />

      <main>
        <HeroAndHowItWorks
          onOpenGuidance={() => setGuidanceOpen(true)}
          onScrollToSchedule={() => scrollToSection("como-agendar")}
        />

        <SchedulingAndDiagnostic
          onPickTeacher={() => scrollToSection("professores")}
          onOpenFirstSlot={() => setFirstSlotOpen(true)}
          onOpenQuiz={() => setQuizOpen(true)}
          onOpenDiagnostic={() => setDiagnosticOpen(true)}
        />

        <TeachersAndFaq
          onSelectTeacher={(teacher) => setActiveBooking({ teacher })}
        />
      </main>

      <FooterAndWhatsApp
        onOpenPlans={() => setPlansOpen(true)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        onOpenGuidance={() => setGuidanceOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <BookingModal
        teacher={activeBooking?.teacher ?? null}
        initialDateIso={activeBooking?.dateIso}
        initialTimeSlot={activeBooking?.timeSlot}
        initialAudience={activeBooking?.audience}
        onClose={() => setActiveBooking(null)}
        onConfirmBooking={handleConfirmBooking}
      />

      <GuidanceModal open={guidanceOpen} onOpenChange={setGuidanceOpen} />

      <FirstSlotModal
        open={firstSlotOpen}
        onOpenChange={setFirstSlotOpen}
        onProceedBooking={(teacher, dateIso, timeSlot) =>
          setActiveBooking({ teacher, dateIso, timeSlot })
        }
      />

      <TeacherQuizModal
        open={quizOpen}
        onOpenChange={setQuizOpen}
        onBookRecommended={(teacher, audience) => setActiveBooking({ teacher, audience })}
      />

      <DiagnosticModal
        open={diagnosticOpen}
        onOpenChange={setDiagnosticOpen}
        onScheduleSubject={handleScheduleForSubject}
      />

      <PlansModal
        open={plansOpen}
        onOpenChange={setPlansOpen}
        onStartFreeTrial={() => scrollToSection("professores")}
      />

      <PortalModal
        open={portalOpen}
        onOpenChange={setPortalOpen}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onScheduleNew={() => scrollToSection("professores")}
      />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { TopBarAndNavbar } from "@/components/TopBarAndNavbar";
import { HeroAndHowItWorks } from "@/components/HeroAndHowItWorks";
import { SchedulingAndDiagnostic } from "@/components/SchedulingAndDiagnostic";
import { TeacherAndFaq } from "@/components/TeacherAndFaq";
import { BookingModal } from "@/components/BookingModal";
import {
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
  PROMO_BAR_TEXT,
  WHATSAPP_NUMBER,
  TEACHER,
  type Subject,
  type Teacher,
} from "@/data/platform-data";
import { loadSiteContent, type SiteContent } from "@/lib/site-content";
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
          "Agende sua aula experimental gratuita de 1 hora em Matemática, Química ou Física com uma professora especialista e lousa digital interativa.",
      },
      {
        property: "og:title",
        content: `${BRAND_NAME} — Agende sua aula gratuita de Exatas`,
      },
      {
        property: "og:description",
        content:
          "Aulas particulares e reforço escolar 100% online de Matemática, Química e Física com uma única professora acompanhando você.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface ActiveBookingState {
  teacher: Teacher;
  subject?: Subject;
  dateIso?: string;
  timeSlot?: string;
  audience?: string;
}

function Index() {
  const [bookings, setBookings] = useState<BookedClass[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [activeBooking, setActiveBooking] = useState<ActiveBookingState | null>(null);
  const [guidanceOpen, setGuidanceOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [plansOpen, setPlansOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  useEffect(() => {
    setBookings(loadBookings());
    loadSiteContent().then(setSiteContent).catch((error) => console.error("Falha ao carregar conteúdo do site:", error));
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScheduleForSubject = (subject: Subject) => {
    setActiveBooking({ teacher: TEACHER, subject });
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
        brandName={siteContent?.brandName ?? BRAND_NAME}
        promoBarText={siteContent?.promoBarText ?? PROMO_BAR_TEXT}
      />

      <main>
        <HeroAndHowItWorks
          onScrollToSchedule={() => scrollToSection("como-agendar")}
        />

        <SchedulingAndDiagnostic
          onOpenProfile={() => scrollToSection("professora")}
          onOpenQuiz={() => setQuizOpen(true)}
          onOpenDiagnostic={() => setDiagnosticOpen(true)}
        />

        <TeacherAndFaq
          onBook={(teacher) => setActiveBooking({ teacher })}
          teacherName={siteContent?.teacher.name ?? TEACHER.name}
          teacherCredentials={siteContent?.teacher.credentials ?? TEACHER.credentials}
          teacherBio={siteContent?.teacher.bio ?? TEACHER.bio}
        />
      </main>

      <FooterAndWhatsApp
        onOpenPlans={() => setPlansOpen(true)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        onOpenGuidance={() => setGuidanceOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        brandName={siteContent?.brandName ?? BRAND_NAME}
        whatsappNumber={siteContent?.whatsappNumber ?? WHATSAPP_NUMBER}
      />

      <BookingModal
        teacher={activeBooking?.teacher ?? null}
        initialSubject={activeBooking?.subject}
        initialDateIso={activeBooking?.dateIso}
        initialTimeSlot={activeBooking?.timeSlot}
        initialAudience={activeBooking?.audience}
        onClose={() => setActiveBooking(null)}
        onConfirmBooking={handleConfirmBooking}
      />

      <GuidanceModal open={guidanceOpen} onOpenChange={setGuidanceOpen} />

      <TeacherQuizModal
        open={quizOpen}
        onOpenChange={setQuizOpen}
        onBookRecommended={(teacher, subject, audience) =>
          setActiveBooking({ teacher, subject, audience })
        }
      />

      <DiagnosticModal
        open={diagnosticOpen}
        onOpenChange={setDiagnosticOpen}
        onScheduleSubject={handleScheduleForSubject}
      />

      <PlansModal
        open={plansOpen}
        onOpenChange={setPlansOpen}
        onStartFreeTrial={() => scrollToSection("professora")}
      />

      <PortalModal
        open={portalOpen}
        onOpenChange={setPortalOpen}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onScheduleNew={() => scrollToSection("professora")}
      />
    </div>
  );
}

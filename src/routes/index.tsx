import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TopBarAndNavbar } from "@/components/TopBarAndNavbar";
import { HeroAndHowItWorks } from "@/components/HeroAndHowItWorks";
import { SchedulingAndDiagnostic } from "@/components/SchedulingAndDiagnostic";
import { TeacherAndFaq } from "@/components/TeacherAndFaq";
import { BookingModal } from "@/components/BookingModal";
import {
  GuidanceModal,
} from "@/components/InteractiveModals";
import {
  DiagnosticModal,
  PlansModal,
} from "@/components/DiagnosticAndPlansModals";
import { FooterAndWhatsApp } from "@/components/FooterAndWhatsApp";
import {
  BRAND_NAME,
  PROMO_BAR_TEXT,
  WHATSAPP_NUMBER,
  TEACHER,
  type Subject,
  type Teacher,
} from "@/data/platform-data";
import {
  loadBookings,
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
          "Aulas particulares e reforço escolar de Matemática, Química e Física com uma professora especialista e lousa digital interativa.",
      },
      {
        property: "og:title",
        content: `${BRAND_NAME} — Aulas particulares de Matemática, Química e Física`,
      },
      {
        property: "og:description",
        content:
          "Aulas particulares e reforço escolar 100% online de Matemática, Química e Física com uma única professora acompanhando você.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aulasdaana.lovable.app/" },
      { property: "og:image", content: "https://aulasdaana.lovable.app/share-logo.png" },
      { property: "og:image:width", content: "400" },
      { property: "og:image:height", content: "210" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: "Logotipo Aulas da Ana" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${BRAND_NAME} — Aulas particulares de Matemática, Química e Física` },
      { name: "twitter:description", content: "Aulas particulares online de Matemática, Química e Física." },
      { name: "twitter:image", content: "https://aulasdaana.lovable.app/share-logo.png" },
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
  const [activeBooking, setActiveBooking] = useState<ActiveBookingState | null>(null);
  const [guidanceOpen, setGuidanceOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [plansOpen, setPlansOpen] = useState(false);

  useEffect(() => {
    setBookings(loadBookings());
  }, []);

  const handleScheduleForSubject = (subject: Subject) => {
    setActiveBooking({ teacher: TEACHER, subject });
  };

  const handleOpenBooking = () => {
    setActiveBooking({ teacher: TEACHER });
  };

  const handleConfirmBooking = (booking: BookedClass) => {
    setBookings(saveBooking(booking));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBarAndNavbar
        onOpenPlans={() => setPlansOpen(true)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        onOpenGuidance={() => setGuidanceOpen(true)}
        onOpenBooking={handleOpenBooking}
        brandName={BRAND_NAME}
        promoBarText={PROMO_BAR_TEXT}
      />

      <main>
        <HeroAndHowItWorks onOpenPlans={() => setPlansOpen(true)} />

        <SchedulingAndDiagnostic
          onOpenDiagnostic={() => setDiagnosticOpen(true)}
        />

        <TeacherAndFaq
          teacherName={TEACHER.name}
          teacherCredentials={TEACHER.credentials}
          teacherBio={TEACHER.bio}
        />
      </main>

      <FooterAndWhatsApp
        onOpenPlans={() => setPlansOpen(true)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        onOpenGuidance={() => setGuidanceOpen(true)}
        onOpenBooking={handleOpenBooking}
        brandName={BRAND_NAME}
        whatsappNumber={WHATSAPP_NUMBER}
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

      <DiagnosticModal
        open={diagnosticOpen}
        onOpenChange={setDiagnosticOpen}
        onScheduleSubject={handleScheduleForSubject}
      />

      <PlansModal
        open={plansOpen}
        onOpenChange={setPlansOpen}
      />
    </div>
  );
}

import { useState } from "react";
import { ArrowRight, GraduationCap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";


interface TopBarAndNavbarProps {
  onOpenPlans: () => void;
  onOpenDiagnostic: () => void;
  onOpenGuidance: () => void;
  onOpenBooking: () => void;
  brandName: string;
  promoBarText: string;
}

export function TopBarAndNavbar({
  onOpenPlans,
  onOpenDiagnostic,
  onOpenGuidance,
  onOpenBooking,
  brandName,
  promoBarText,
}: TopBarAndNavbarProps) {
  const [showPromo, setShowPromo] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-surface/95 backdrop-blur-md">
      {showPromo && (
        <div className="bg-foreground text-primary-foreground">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 text-xs sm:px-6 sm:text-sm">
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
              <span className="font-medium">{promoBarText}</span>
              <button
                type="button"
                onClick={onOpenPlans}
                className="inline-flex items-center gap-1 font-semibold underline decoration-primary-foreground/60 underline-offset-4 transition-opacity hover:opacity-85"
              >
                Ver planos
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowPromo(false)}
              aria-label="Fechar aviso promocional"
              className="rounded-md p-1 opacity-75 transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("inicio");
          }}
          className="flex items-center gap-2.5 text-foreground"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
            {brandName}
          </span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
          <button type="button" onClick={onOpenBooking} className="transition-colors hover:text-foreground">
            Agendar Aula
          </button>
          <button type="button" onClick={onOpenPlans} className="transition-colors hover:text-foreground">
            Planos &amp; Pacotes
          </button>
          <button type="button" onClick={onOpenDiagnostic} className="transition-colors hover:text-foreground">
            Diagnóstico de Exatas
          </button>
          <button type="button" onClick={() => scrollTo("professora")} className="transition-colors hover:text-foreground">
            Quem Somos
          </button>
          <button type="button" onClick={onOpenGuidance} className="transition-colors hover:text-foreground">
            Fale Conosco
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Abrir menu" className="rounded-xl lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left font-display">{brandName}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2">
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                >
                  Agendar Aula
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPlans();
                  }}
                >
                  Planos &amp; Pacotes
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDiagnostic();
                  }}
                >
                  Diagnóstico de Exatas
                </Button>
                <Button variant="ghost" className="justify-start" onClick={() => scrollTo("professora")}>
                  Quem Somos
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenGuidance();
                  }}
                >
                  Fale Conosco
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
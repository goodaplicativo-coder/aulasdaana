import { GraduationCap, Mail, MessageCircle, Phone } from "lucide-react";
import { BRAND_NAME, buildWhatsAppUrl } from "@/data/platform-data";

interface FooterAndWhatsAppProps {
  onOpenPlans: () => void;
  onOpenDiagnostic: () => void;
  onOpenGuidance: () => void;
  onOpenBooking: () => void;
  brandName: string;
  whatsappNumber: string;
}

const WHATSAPP_OPTIONS = [
  {
    label: "Dúvidas sobre aulas de Matemática",
    message: `Olá! Gostaria de tirar dúvidas sobre aulas particulares de Matemática na ${BRAND_NAME}.`,
  },
  {
    label: "Dúvidas sobre Química ou Física",
    message: `Olá! Gostaria de tirar dúvidas sobre aulas de Química ou Física na ${BRAND_NAME}.`,
  },
  {
    label: "Saber sobre pacotes de aulas",
    message: `Olá! Quero saber mais sobre os pacotes de aulas para ENEM e Vestibulares 2027 na ${BRAND_NAME}.`,
  },
  {
    label: "Já sou aluno",
    message: `Olá! Já sou aluno da ${BRAND_NAME} e preciso de atendimento.`,
  },
];

export function FooterAndWhatsApp({
  onOpenPlans,
  onOpenDiagnostic,
  onOpenGuidance,
  brandName,
  whatsappNumber,
}: FooterAndWhatsAppProps) {
  return (
    <>
      <footer id="rodape" className="border-t border-border bg-foreground text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold">{BRAND_NAME}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/75">
              Aulas particulares, reforço e preparação para concurso. Método 100% focado em Matemática, Química e Física, com lousa digital interativa e uma professora acompanhando você do início ao fim.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground/90">
              Links úteis
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <button type="button" onClick={onOpenPlans} className="hover:text-primary-foreground">
                  Planos &amp; Pacotes 2027
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDiagnostic} className="hover:text-primary-foreground">
                  Teste Diagnóstico de Exatas
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground/90">
              Contato
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="select-all">(12) 99645-3289 (WhatsApp)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>contato@aulasdaana.com.br</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGuidance}
                  className="mt-1 inline-flex items-center gap-1.5 font-semibold text-primary-foreground underline underline-offset-4 hover:opacity-85"
                >
                  Solicitar orientação pedagógica
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:px-6">
            <p>© {new Date().getFullYear()} {BRAND_NAME}. Todos os direitos reservados.</p>
            <p>Matemática · Química · Física · 100% Online</p>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl("Olá! Gostaria de agendar uma aula de Exatas.", whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir conversa pelo WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2.5 rounded-full bg-whatsapp px-5 font-semibold text-whatsapp-foreground shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden text-sm sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
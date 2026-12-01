import profRafaelImg from "@/assets/teachers/prof-rafael.jpg";
import profCamilaImg from "@/assets/teachers/prof-camila.jpg";
import profHenriqueImg from "@/assets/teachers/prof-henrique.jpg";
import profBeatrizImg from "@/assets/teachers/prof-beatriz.jpg";
import profLucasImg from "@/assets/teachers/prof-lucas.jpg";
import profMarianaImg from "@/assets/teachers/prof-mariana.jpg";

export const BRAND_NAME = "Aulas da Ana";
export const WHATSAPP_NUMBER = "5511999990000";
export const PROMO_BAR_TEXT =
  "Garanta pacotes de aulas para o ENEM e Vestibulares 2027 com até 23% de desconto";

export type Subject = "Matemática" | "Química" | "Física";
export type StudentLevel =
  | "Ensino Fundamental"
  | "Ensino Médio"
  | "ENEM e Vestibulares"
  | "Cálculo e Ensino Superior";

export interface Teacher {
  id: string;
  name: string;
  subject: Subject;
  credentials: string;
  bio: string;
  photo: string;
  tags: string[];
  levels: StudentLevel[];
  timeSlots: string[];
}

export const SUBJECT_STYLES: Record<
  Subject,
  { badge: string; dot: string; border: string; activeTab: string }
> = {
  Matemática: {
    badge: "bg-math-soft text-math-foreground border-math/20",
    dot: "bg-math",
    border: "border-math/25",
    activeTab: "bg-math text-primary-foreground shadow-sm",
  },
  Química: {
    badge: "bg-chemistry-soft text-chemistry-foreground border-chemistry/20",
    dot: "bg-chemistry",
    border: "border-chemistry/25",
    activeTab: "bg-chemistry text-primary-foreground shadow-sm",
  },
  Física: {
    badge: "bg-physics-soft text-physics-foreground border-physics/20",
    dot: "bg-physics",
    border: "border-physics/25",
    activeTab: "bg-physics text-primary-foreground shadow-sm",
  },
};

export const TEACHERS: Teacher[] = [
  {
    id: "rafael-mendes",
    name: "Prof. Rafael Mendes",
    subject: "Matemática",
    credentials: "Licenciado e Mestre em Matemática pela USP",
    bio: "Especialista em transformar álgebra, funções e geometria em raciocínio visual claro para provas e vestibulares.",
    photo: profRafaelImg,
    tags: ["Matemática", "Álgebra e Geometria", "ENEM e Fuvest"],
    levels: ["Ensino Médio", "ENEM e Vestibulares"],
    timeSlots: ["09:00", "11:00", "14:30", "17:00", "19:30"],
  },
  {
    id: "camila-nogueira",
    name: "Profa. Camila Nogueira",
    subject: "Matemática",
    credentials: "Bacharel em Matemática Aplicada pela UNICAMP",
    bio: "Didática paciente para reforço escolar do Fundamental ao Cálculo I, com foco em construir autonomia na resolução.",
    photo: profCamilaImg,
    tags: ["Matemática", "Reforço Escolar", "Cálculo e Funções"],
    levels: ["Ensino Fundamental", "Ensino Médio", "Cálculo e Ensino Superior"],
    timeSlots: ["08:30", "10:30", "15:00", "18:00", "20:00"],
  },
  {
    id: "henrique-vasconcelos",
    name: "Prof. Henrique Vasconcelos",
    subject: "Química",
    credentials: "Engenheiro Químico pela UFRJ",
    bio: "Foco em estequiometria, físico-química e resolução de questões contextualizadas de alto nível para Medicina e ENEM.",
    photo: profHenriqueImg,
    tags: ["Química", "Físico-Química", "Estequiometria"],
    levels: ["Ensino Médio", "ENEM e Vestibulares", "Cálculo e Ensino Superior"],
    timeSlots: ["09:30", "13:30", "16:00", "18:30", "20:00"],
  },
  {
    id: "beatriz-almeida",
    name: "Profa. Beatriz Almeida",
    subject: "Química",
    credentials: "Mestre em Química Orgânica pela UNESP",
    bio: "Ensina ligações, reações orgânicas e química geral com mapas visuais na lousa digital para fixação sem decoreba.",
    photo: profBeatrizImg,
    tags: ["Química", "Química Orgânica", "ENEM e Fuvest"],
    levels: ["Ensino Fundamental", "Ensino Médio", "ENEM e Vestibulares"],
    timeSlots: ["10:00", "14:00", "16:30", "19:00"],
  },
  {
    id: "lucas-ferreira",
    name: "Prof. Lucas Ferreira",
    subject: "Física",
    credentials: "Mestre em Física Teórica pela USP",
    bio: "Descomplica mecânica, eletromagnetismo e termodinâmica conectando cada fórmula a situações reais do dia a dia.",
    photo: profLucasImg,
    tags: ["Física", "Física Mecânica", "ENEM e Fuvest"],
    levels: ["Ensino Médio", "ENEM e Vestibulares", "Cálculo e Ensino Superior"],
    timeSlots: ["09:00", "14:00", "17:30", "19:30", "21:00"],
  },
  {
    id: "mariana-costa",
    name: "Profa. Mariana Costa",
    subject: "Física",
    credentials: "Doutoranda em Física pela UFMG",
    bio: "Acompanhamento próximo para superar o bloqueio com gráficos, cinemática e ondulatória no Fundamental e Médio.",
    photo: profMarianaImg,
    tags: ["Física", "Cinemática e Óptica", "Reforço Escolar"],
    levels: ["Ensino Fundamental", "Ensino Médio", "ENEM e Vestibulares"],
    timeSlots: ["08:30", "11:00", "15:30", "18:00"],
  },
];

export interface DiagnosticQuestion {
  id: number;
  subject: Subject;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    subject: "Matemática",
    prompt:
      "Em uma função do 1º grau f(x) = 3x - 6, qual é o valor de x para que f(x) = 9?",
    options: ["x = 3", "x = 5", "x = 1", "x = 6"],
    correctIndex: 1,
    explanation: "Resolvendo 3x - 6 = 9, temos 3x = 15 e, portanto, x = 5.",
  },
  {
    id: 2,
    subject: "Química",
    prompt:
      "Na reação balanceada 2 H₂ + O₂ → 2 H₂O, quantos mols de água são formados a partir de 4 mols de H₂ (com O₂ em excesso)?",
    options: ["2 mols", "4 mols", "6 mols", "8 mols"],
    correctIndex: 1,
    explanation: "A proporção molar entre H₂ e H₂O é 2:2 (ou 1:1), então 4 mols de H₂ formam 4 mols de H₂O.",
  },
  {
    id: 3,
    subject: "Física",
    prompt:
      "Um automóvel percorre 180 km em 2 horas com velocidade constante. Qual é a sua velocidade média?",
    options: ["60 km/h", "80 km/h", "90 km/h", "120 km/h"],
    correctIndex: 2,
    explanation: "Usando v = Δs / Δt, temos v = 180 km / 2 h = 90 km/h.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Quanto tempo dura a aula experimental gratuita?",
    answer:
      "A aula experimental tem duração completa de 1 hora (60 minutos). É tempo suficiente para o professor avaliar sua base, resolver exercícios reais na sua dificuldade e montar um plano de estudos.",
  },
  {
    question: "Como funciona a lousa digital para cálculos, gráficos e fórmulas?",
    answer:
      "Durante a videochamada, o professor usa mesa digitalizadora em uma lousa interativa compartilhada em tempo real. Você acompanha cada passo dos cálculos, fórmulas e desenhos, e recebe o PDF da lousa ao final.",
  },
  {
    question: "Preciso pagar algo ou cadastrar cartão para agendar a aula gratuita?",
    answer:
      "Não. A aula experimental é 100% gratuita, sem cartão de crédito e sem compromisso. Você só contrata um pacote se gostar da metodologia e do professor.",
  },
  {
    question: "Posso remarcar ou cancelar minha aula se surgir um imprevisto?",
    answer:
      "Sim! Você pode remarcar ou cancelar gratuitamente com até 6 horas de antecedência pelo WhatsApp ou pelo Portal do Aluno.",
  },
  {
    question: "Vou receber lembretes e o link da sala antes da aula?",
    answer:
      "Com certeza. Enviamos confirmação imediata por e-mail e WhatsApp com o link da sala (Google Meet + Lousa Interativa), além de lembretes 24h e 30 minutos antes do início.",
  },
  {
    question: "Posso agendar a aula gratuita para meu filho ou filha?",
    answer:
      "Sim! Muitos pais agendam conosco para reforço escolar ou preparação para vestibulares. No formulário de agendamento, basta selecionar 'Para meu filho ou filha' e acompanhar o feedback pedagógico após a aula.",
  },
];

export const PLANS = [
  {
    id: "reforco",
    name: "Reforço Essencial",
    badge: "Ideal para rotina escolar",
    lessons: "4 aulas/mês (1h cada)",
    discount: "10% OFF",
    pricePerLesson: "R$ 89",
    features: [
      "Professor exclusivo da matéria escolhida",
      "Lousa digital interativa + PDF das aulas",
      "Remarcação flexível com 6h de antecedência",
    ],
  },
  {
    id: "enem-2027",
    name: "Pacote ENEM & Vestibulares 2027",
    badge: "Mais escolhido",
    lessons: "12 aulas (3 meses)",
    discount: "23% OFF",
    pricePerLesson: "R$ 76",
    highlighted: true,
    features: [
      "Combine Matemática, Química e Física no mesmo pacote",
      "Plano de estudos personalizado + listas comentadas",
      "Acompanhamento pedagógico mensal com simulados",
    ],
  },
  {
    id: "intensivo",
    name: "Intensivo Provas & Cálculo",
    badge: "Foco em resultado rápido",
    lessons: "8 aulas/mês (1h cada)",
    discount: "16% OFF",
    pricePerLesson: "R$ 82",
    features: [
      "2 encontros semanais ao vivo",
      "Resolução das suas listas e provas anteriores",
      "Suporte para dúvidas pontuais entre aulas",
    ],
  },
];

export interface DayOption {
  iso: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
}

export function getNext7Days(baseDate: Date = new Date()): DayOption[] {
  const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const days: DayOption[] = [];

  for (let i = 1; i <= 7; i++) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const weekdayShort = weekdays[d.getDay()] ?? "Dia";
    const monthShort = months[d.getMonth()] ?? "";
    days.push({
      iso: `${yyyy}-${mm}-${dd}`,
      weekdayShort,
      dayNumber: dd,
      monthShort,
      fullLabel: `${weekdayShort}, ${dd} de ${monthShort}`,
    });
  }
  return days;
}

export function matchRecommendedTeacher(subject: Subject, level: StudentLevel): Teacher {
  const subjectTeachers = TEACHERS.filter((t) => t.subject === subject);
  const exact = subjectTeachers.find((t) => t.levels.includes(level));
  return exact ?? subjectTeachers[0] ?? TEACHERS[0]!;
}

export function findTeacherForSlot(subject: Subject, timeSlot: string): Teacher {
  const subjectTeachers = TEACHERS.filter((t) => t.subject === subject);
  const withSlot = subjectTeachers.find((t) => t.timeSlots.includes(timeSlot));
  return withSlot ?? subjectTeachers[0] ?? TEACHERS[0]!;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleCalendarUrl(params: {
  teacherName: string;
  subject: Subject;
  dateIso: string;
  timeSlot: string;
  meetingLink: string;
}): string {
  const [year, month, day] = params.dateIso.split("-");
  const [hourStr, minStr] = params.timeSlot.split(":");
  const startHour = Number(hourStr ?? "10");
  const endHour = String((startHour + 1) % 24).padStart(2, "0");
  const start = `${year}${month}${day}T${String(startHour).padStart(2, "0")}${minStr ?? "00"}00`;
  const end = `${year}${month}${day}T${endHour}${minStr ?? "00"}00`;
  const text = `Aula Gratuita de ${params.subject} — ${BRAND_NAME}`;
  const details = `Aula particular online com ${params.teacherName}.\nSala virtual (Google Meet + Lousa Interativa): ${params.meetingLink}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}&dates=${start}/${end}&details=${encodeURIComponent(details)}`;
}
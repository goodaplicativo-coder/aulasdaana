import profAnaImg from "@/assets/teachers/prof-ana.jpg";

export const BRAND_NAME = "Aulas da Ana";
export const WHATSAPP_NUMBER = "5511999990000";
export const PROMO_BAR_TEXT =
  "Garanta pacotes de aulas para o ENEM e Vestibulares 2027 com até 23% de desconto";

export type Subject = "Matemática" | "Química" | "Física";
export type PlanModality = "Online" | "Presencial" | "Residencial";
export type StudentLevel =
  | "Ensino Fundamental"
  | "Ensino Médio"
  | "ENEM e Vestibulares"
  | "Cálculo e Ensino Superior";

export const SUBJECTS: Subject[] = ["Matemática", "Química", "Física"];

export const STUDENT_LEVELS: StudentLevel[] = [
  "Ensino Fundamental",
  "Ensino Médio",
  "ENEM e Vestibulares",
  "Cálculo e Ensino Superior",
];

export interface Teacher {
  id: string;
  name: string;
  subjects: Subject[];
  credentials: string;
  bio: string;
  photo: string;
  tags: string[];
  levels: StudentLevel[];
  timeSlots: string[];
}

export const TEACHER: Teacher = {
  id: "ana",
  name: "Professora Ana",
  subjects: ["Matemática", "Química", "Física"],
  credentials: "Licenciada em Matemática pela USP e Mestre em Ensino de Ciências",
  bio: "Dou as três matérias na mesma lousa porque elas se explicam: a base de Matemática destrava a Química e a Física. Cada aula começa pelo que você já sabe, termina com os exercícios resolvidos passo a passo e com o PDF da lousa salvo.",
  photo: profAnaImg,
  tags: ["Matemática", "Química", "Física", "ENEM e Fuvest", "Reforço Escolar"],
  levels: ["Ensino Fundamental", "Ensino Médio", "ENEM e Vestibulares", "Cálculo e Ensino Superior"],
  timeSlots: ["08:00", "09:30", "11:00", "13:30", "15:00", "17:00", "18:30", "20:00"],
};

export const LEVEL_PLANS: Record<StudentLevel, string> = {
  "Ensino Fundamental":
    "Recuperação da base com listas progressivas e acompanhamento semanal do conteúdo da escola.",
  "Ensino Médio":
    "Acompanhamento do conteúdo da escola com resolução de provas e exercícios de cada bimestre.",
  "ENEM e Vestibulares":
    "Cronograma de revisão com simulados e resolução de questões por tema, priorizando o que mais cai.",
  "Cálculo e Ensino Superior":
    "Resolução das listas universitárias com foco em Cálculo I e II e nos fundamentos por trás das fórmulas.",
};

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
      "A aula experimental tem duração completa de 1 hora (60 minutos). É tempo suficiente para a professora avaliar sua base, resolver exercícios reais na sua dificuldade e montar um plano de estudos.",
  },
  {
    question: "Como funciona a lousa digital para cálculos, gráficos e fórmulas?",
    answer:
      "Durante a videochamada, a professora usa mesa digitalizadora em uma lousa interativa compartilhada em tempo real. Você acompanha cada passo dos cálculos, fórmulas e desenhos, e recebe o PDF da lousa ao final.",
  },
  {
    question: "Preciso pagar algo ou cadastrar cartão para agendar a aula gratuita?",
    answer:
      "Não. A aula experimental é 100% gratuita, sem cartão de crédito e sem compromisso. Você só contrata um pacote se gostar da metodologia da professora.",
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

export interface PlanModalityOption {
  id: PlanModality;
  label: string;
  description: string;
  highlightFeature: string;
}

export const PLAN_MODALITIES: PlanModalityOption[] = [
  {
    id: "Online",
    label: "Online",
    description: "Videochamada ao vivo com lousa digital interativa e PDF da aula.",
    highlightFeature: "Lousa digital interativa + PDF das aulas",
  },
  {
    id: "Presencial",
    label: "Presencial",
    description: "Aulas presenciais no espaço de estudos da Professora Ana.",
    highlightFeature: "Atendimento presencial com material impresso de apoio",
  },
  {
    id: "Residencial",
    label: "Residencial",
    description: "A Professora Ana vai até a sua casa no horário combinado.",
    highlightFeature: "Aula na sua residência com acompanhamento individual",
  },
];

export interface PlanItem {
  id: string;
  name: string;
  badge: string;
  lessons: string;
  discount: string;
  prices: Record<PlanModality, string>;
  highlighted?: boolean;
  features: string[];
}

export const PLANS: PlanItem[] = [
  {
    id: "reforco",
    name: "Reforço Essencial",
    badge: "Ideal para rotina escolar",
    lessons: "4 aulas/mês (1h cada)",
    discount: "10% OFF",
    prices: { Online: "R$ 89", Presencial: "R$ 105", Residencial: "R$ 125" },
    features: [
      "A mesma professora em todas as aulas",
      "Resolução passo a passo das suas dúvidas",
      "Remarcação flexível com 6h de antecedência",
    ],
  },
  {
    id: "enem-2027",
    name: "Pacote ENEM & Vestibulares 2027",
    badge: "Mais escolhido",
    lessons: "12 aulas (3 meses)",
    discount: "23% OFF",
    prices: { Online: "R$ 76", Presencial: "R$ 92", Residencial: "R$ 110" },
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
    prices: { Online: "R$ 82", Presencial: "R$ 98", Residencial: "R$ 118" },
    features: [
      "2 encontros semanais individuais",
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

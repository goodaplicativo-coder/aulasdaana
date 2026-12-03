export interface SiteContent {
  brandName: string;
  whatsappNumber: string;
  promoBarText: string;
  teacher: {
    name: string;
    credentials: string;
    bio: string;
  };
}

const SUPABASE_URL = import.meta.env["VITE_SUPABASE_URL"];
const SUPABASE_KEY = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
const SESSION_KEY = "aulas-ana-admin-session";

export function hasSupabaseConfig() {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

function headers(token?: string): HeadersInit {
  return {
    apikey: SUPABASE_KEY,
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function loadSiteContent(): Promise<SiteContent | null> {
  if (!hasSupabaseConfig()) return null;
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/site_content?id=eq.1&select=content`,
    { headers: headers() },
  );
  if (!response.ok) throw new Error("Não foi possível carregar o conteúdo do site.");
  const rows = (await response.json()) as Array<{ content: SiteContent }>;
  return rows[0]?.content ?? null;
}

export function readAdminSession(): { access_token: string; refresh_token?: string } | null {
  if (typeof window === "undefined") return null;
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const accessToken = hash.get("access_token");
  const refreshToken = hash.get("refresh_token");
  if (accessToken) {
    const session: { access_token: string; refresh_token?: string } = refreshToken
      ? { access_token: accessToken, refresh_token: refreshToken }
      : { access_token: accessToken };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
    return session;
  }
  try {
    const saved = window.localStorage.getItem(SESSION_KEY);
    return saved ? (JSON.parse(saved) as { access_token: string; refresh_token?: string }) : null;
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}

export async function signInAdmin(email: string, password: string) {
  if (!hasSupabaseConfig()) throw new Error("Falta configurar a conexão do Supabase no aplicativo.");
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ email, password }),
  });
  const data = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    refresh_token?: string;
    msg?: string;
    message?: string;
    error_description?: string;
  };
  if (!response.ok || !data.access_token) {
    throw new Error(data.msg || data.message || data.error_description || "E-mail ou senha incorretos.");
  }
  return data.refresh_token
    ? { access_token: data.access_token, refresh_token: data.refresh_token }
    : { access_token: data.access_token };
}

export function saveAdminSession(session: { access_token: string; refresh_token?: string }) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export async function getAdminUser(token: string) {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: headers(token),
  });
  if (!response.ok) throw new Error("Sessão expirada. Solicite um novo link de acesso.");
  const user = (await response.json()) as {
    id: string;
    email?: string;
    app_metadata?: { role?: string };
  };
  if (user.app_metadata?.role !== "admin") {
    throw new Error("Este e-mail não tem permissão de administrador.");
  }
  return user;
}

export async function saveSiteContent(content: SiteContent, token: string, userId: string) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/site_content?id=eq.1`, {
    method: "PATCH",
    headers: { ...headers(token), Prefer: "return=representation" },
    body: JSON.stringify({
      content,
      updated_at: new Date().toISOString(),
      updated_by: userId,
    }),
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => ({}))) as { message?: string; details?: string };
    throw new Error(data.message || data.details || "Não foi possível salvar. Verifique a permissão de administrador.");
  }
}

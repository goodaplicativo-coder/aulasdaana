import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, GraduationCap, LoaderCircle, LogOut, LockKeyhole, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  clearAdminSession,
  getAdminUser,
  hasSupabaseConfig,
  loadSiteContent,
  readAdminSession,
  saveAdminSession,
  signInAdmin,
  saveSiteContent,
  type SiteContent,
} from "@/lib/site-content";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Área Administrativa — Aulas da Ana" }] }),
  component: AdminPage,
});

const DEFAULT_CONTENT: SiteContent = {
  brandName: "Aulas da Ana",
  whatsappNumber: "5512996453289",
  promoBarText: "Garanta pacotes de aulas para o ENEM e Vestibulares 2027 com até 23% de desconto",
  teacher: {
    name: "Professora Ana",
    credentials: "Licenciada em Matemática pela USP e Mestre em Ensino de Ciências",
    bio: "Dou as três matérias na mesma lousa porque elas se explicam: a base de Matemática destrava a Química e a Física.",
  },
};

function AdminPage() {
  const [email, setEmail] = useState("cardestudantil@gmail.com");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [draft, setDraft] = useState<SiteContent>(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function initialize() {
      try {
        if (!hasSupabaseConfig()) {
          setError("A conexão do Supabase ainda não foi configurada no aplicativo.");
          return;
        }
        const session = readAdminSession();
        if (!session?.access_token) return;
        const user = await getAdminUser(session.access_token);
        const content = await loadSiteContent();
        if (!active) return;
        setToken(session.access_token);
        setUserId(user.id);
        if (content) setDraft(content);
      } catch (cause) {
        if (active) {
          clearAdminSession();
          setError(cause instanceof Error ? cause.message : "Não foi possível validar o acesso.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void initialize();
    return () => { active = false; };
  }, []);

  const updateTeacher = (field: keyof SiteContent["teacher"], value: string) => {
    setDraft((current) => ({ ...current, teacher: { ...current.teacher, [field]: value } }));
  };

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const session = await signInAdmin(email.trim(), password);
      const user = await getAdminUser(session.access_token);
      saveAdminSession(session);
      const content = await loadSiteContent();
      setToken(session.access_token);
      setUserId(user.id);
      if (content) setDraft(content);
      setPassword("");
      toast.success("Acesso administrativo confirmado.");
    } catch (cause) {
      clearAdminSession();
      setError(cause instanceof Error ? cause.message : "Não foi possível entrar.");
    } finally {
      setSending(false);
    }
  };

  const save = async () => {
    if (!token || !userId) return;
    setSaving(true);
    setError("");
    try {
      await saveSiteContent(draft, token, userId);
      toast.success("Alterações salvas no site!");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível salvar.");
    } finally {
      setSaving(false);
    }
  };

  const logout = () => {
    clearAdminSession();
    setToken(null);
    setUserId(null);
    setDraft(DEFAULT_CONTENT);
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center gap-2 text-muted-foreground"><LoaderCircle className="h-5 w-5 animate-spin" /> Carregando painel...</div>;
  }

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><GraduationCap className="h-6 w-6" /></span>
          <div><p className="text-sm text-muted-foreground">Aulas da Ana</p><h1 className="font-display text-2xl font-bold">Área Administrativa</h1></div>
        </div>

        {!token ? (
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">Acesso do administrador</h2>
            <p className="mt-2 text-sm text-muted-foreground">Entre com o e-mail administrativo e sua senha.</p>
            <form onSubmit={signIn} className="mt-6 space-y-4">
              <label className="block text-sm font-medium">E-mail administrativo
                <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3" />
              </label>
              <label className="block text-sm font-medium">Senha
                <input type="password" required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3" />
              </label>
              <Button type="submit" disabled={sending} className="w-full">{sending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <LockKeyhole className="mr-2 h-4 w-4" />}Entrar</Button>
            </form>
            {error && <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          </section>
        ) : (
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div><p className="text-sm text-muted-foreground">Configurações do aplicativo</p><h2 className="text-xl font-bold">Conteúdo do site</h2></div>
              <Button type="button" variant="outline" size="sm" onClick={logout}><LogOut className="mr-2 h-4 w-4" />Sair</Button>
            </div>
            <div className="space-y-5">
              <Field label="Nome do aplicativo" value={draft.brandName} onChange={(value) => setDraft({ ...draft, brandName: value })} />
              <Field label="WhatsApp (somente números com DDI)" value={draft.whatsappNumber} onChange={(value) => setDraft({ ...draft, whatsappNumber: value })} />
              <Field label="Texto da faixa promocional" value={draft.promoBarText} onChange={(value) => setDraft({ ...draft, promoBarText: value })} />
              <div className="border-t border-border pt-5"><h3 className="mb-4 font-semibold">Informações da professora</h3>
                <Field label="Nome" value={draft.teacher.name} onChange={(value) => updateTeacher("name", value)} />
                <Field label="Formação e credenciais" value={draft.teacher.credentials} onChange={(value) => updateTeacher("credentials", value)} />
                <label className="mt-4 block text-sm font-medium">Apresentação
                  <textarea rows={5} value={draft.teacher.bio} onChange={(event) => updateTeacher("bio", event.target.value)} className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2" />
                </label>
              </div>
              <Button type="button" onClick={save} disabled={saving} className="w-full sm:w-auto">{saving ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Salvar alterações</Button>
              {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
              <p className="flex items-center gap-2 text-xs text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-green-600" /> Alterações são gravadas no Supabase.</p>
            </div>
          </section>
        )}
        <div className="mt-6 text-center"><a href="/" className="text-sm font-medium text-primary underline underline-offset-4">Voltar ao site</a></div>
      </div>
    </main>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label className="block text-sm font-medium">{label}<input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3" /></label>;
}

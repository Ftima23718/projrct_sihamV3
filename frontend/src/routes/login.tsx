import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { toast } from "sonner";
import { hasSupabaseConfig } from "@/integrations/supabase/client";
import { useAuth, fetchUserRole } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>) => ({ redirect: (s.redirect as string) || "" }),
  head: () => ({ meta: [{ title: "Connexion — GF Delights" }] }),
  component: LoginPage,
});

async function redirectByRole(userId: string, navigate: ReturnType<typeof useNavigate>, fallback?: string) {
  const role = await fetchUserRole(userId);
  const target = fallback && fallback !== "/login" ? fallback : role === "admin" ? "/admin" : "/account";
  navigate({ to: target, replace: true });
}

function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { redirect: redirectTo } = Route.useSearch();

  useEffect(() => {
    if (!authLoading && user) {
      redirectByRole(user.id, navigate, redirectTo);
    }
  }, [user, authLoading, navigate, redirectTo]);

  function validateForm(email: string, password: string, name: string) {
    if (!email.trim()) {
      return "L'adresse e-mail est requise.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Veuillez saisir une adresse e-mail valide.";
    }
    if (password.length < 8) {
      return "Le mot de passe doit contenir au moins 8 caractères.";
    }
    if (mode === "signup" && name.trim().length < 2) {
      return "Le nom complet doit comporter au moins 2 caractères.";
    }
    return null;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    if (!hasSupabaseConfig) {
      const message = "Configuration Supabase manquante. Complète frontend/.env avec VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.";
      setFormError(message);
      toast.error(message);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const email = (formData.get("email") as string) ?? "";
    const password = (formData.get("password") as string) ?? "";
    const fullName = (formData.get("name") as string) ?? "";

    const validationError = validateForm(email, password, fullName);
    if (validationError) {
      setFormError(validationError);
      toast.error(validationError);
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        });
        if (error) throw error;
        toast.success("Compte créé. Bienvenue !");
        if (data.user) {
          await redirectByRole(data.user.id, navigate, redirectTo);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Bon retour parmi nous.");
        if (data.user) {
          await redirectByRole(data.user.id, navigate, redirectTo);
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Une erreur est survenue.";
      setFormError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-secondary">Espace client</div>
          <h1 className="mt-3 font-display text-5xl text-primary">
            {mode === "login" ? "Bon retour parmi nous." : "Rejoignez la maison."}
          </h1>
          <p className="mt-4 max-w-md text-muted-foreground">
            {mode === "login"
              ? "Retrouvez vos commandes, vos favoris et vos adresses."
              : "Créez votre compte pour suivre vos commandes et accéder à des sélections privées."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-md border border-border bg-card p-8">
          <div className="flex gap-6 border-b border-border pb-4 text-sm uppercase tracking-[0.25em]">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={
                  "transition-colors " +
                  (mode === m ? "text-primary" : "text-muted-foreground hover:text-primary")
                }
              >
                {m === "login" ? "Connexion" : "Inscription"}
              </button>
            ))}
          </div>

          {mode === "signup" && <Field label="Nom complet" type="text" name="name" />}
          <Field label="Adresse e-mail" type="email" name="email" />
          <Field label="Mot de passe" type="password" name="password" />

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-full bg-primary py-3 text-sm tracking-wide text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {mode === "login" ? "Se connecter" : "Créer mon compte"}
          </button>
          {formError ? (
            <p className="mt-3 text-sm text-red-500">{formError}</p>
          ) : null}
          <Link to="/" className="mt-4 block text-center text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary">
            Retour à la maison
          </Link>
        </form>
      </div>
      <SiteFooter />
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="mt-5 block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <input
        {...rest}
        required
        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-secondary"
      />
    </label>
  );
}

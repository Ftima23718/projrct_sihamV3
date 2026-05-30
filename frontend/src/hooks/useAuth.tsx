import { useEffect, useState } from "react";
import type { AppRole as SupabaseAppRole, Session, User } from "@supabase/supabase-js";
import { hasSupabaseConfig, supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "customer";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    if (!hasSupabaseConfig || !supabase) {
      setSession(null);
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        console.error("Supabase getSession error:", error);
      }
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setSession(session);
      setLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  return {
    session,
    user: session?.user ?? null,
    loading,
  };
}

export function useRole() {
  const { user, loading: authLoading } = useAuth();
  const [role, setRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    if (authLoading) {
      return;
    }

    if (!hasSupabaseConfig || !supabase) {
      setRole(null);
      setLoading(false);
      return;
    }

    if (!user) {
      setRole(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          console.error("Supabase user_roles fetch error:", error);
          setRole("customer");
        } else {
          const roles = (data ?? []).map((r) => (r as { role: string }).role as AppRole);
          setRole(roles.includes("admin") ? "admin" : roles[0] ?? "customer");
        }
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  return {
    role,
    loading: authLoading || loading,
    user,
  };
}

export async function fetchUserRole(userId: string): Promise<AppRole> {
  if (!hasSupabaseConfig || !supabase) {
    return "customer";
  }

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId);

  if (error) {
    console.error("Supabase fetchUserRole error:", error);
    return "customer";
  }

  const roles = (data ?? []).map((r) => (r as { role: string }).role as AppRole);
  return roles.includes("admin") ? "admin" : roles[0] ?? "customer";
}

export async function signOut() {
  if (!hasSupabaseConfig || !supabase) return;
  await supabase.auth.signOut();
}

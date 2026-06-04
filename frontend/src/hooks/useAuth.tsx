import { useEffect, useState } from "react";
import { clearAuth, getStoredUser, getToken } from "@/lib/api";

export type AppRole = "admin" | "customer";

type LocalSession = {
  access_token: string;
  user: {
    id?: string;
    email?: string;
    user_metadata?: { full_name?: string };
  };
};

export function useAuth() {
  const [session, setSession] = useState<LocalSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const syncSession = () => {
      const token = getToken();
      const storedUser = getStoredUser();

      if (!token || !storedUser) {
        setSession(null);
        setLoading(false);
        return;
      }

      setSession({
        access_token: token,
        user: {
          id: storedUser.id,
          email: storedUser.email,
          user_metadata: { full_name: storedUser.fullName },
        },
      });
      setLoading(false);
    };

    syncSession();
    window.addEventListener("auth-change", syncSession);

    return () => window.removeEventListener("auth-change", syncSession);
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
    if (authLoading) return;

    const storedUser = getStoredUser();
    if (!storedUser || !user) {
      setRole(null);
      setLoading(false);
      return;
    }

    setRole(storedUser.role ?? "customer");
    setLoading(false);
  }, [authLoading, user]);

  return {
    role,
    loading: authLoading || loading,
    user,
  };
}

export async function fetchUserRole(_userId: string): Promise<AppRole> {
  return getStoredUser()?.role ?? "customer";
}

export async function signOut() {
  clearAuth();
}

import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { LayoutDashboard, Package, ShoppingCart, Tags, ArrowLeft } from "lucide-react";
import { useRole } from "@/hooks/useAuth";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — GF Delights" }] }),
  component: AdminLayout,
});

const navItems = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Produits", icon: Package },
  { to: "/admin/orders", label: "Commandes", icon: ShoppingCart },
  { to: "/admin/categories", label: "Catégories", icon: Tags },
];

function AdminLayout() {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const { role, loading, user } = useRole();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate({ to: "/login", search: { redirect: pathname }, replace: true });
    } else if (role !== "admin") {
      navigate({ to: "/account", replace: true });
    }
  }, [loading, user, role, navigate, pathname]);

  if (loading || !user || role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        <span className="text-xs uppercase tracking-[0.3em]">Vérification des accès…</span>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-sidebar text-sidebar-foreground">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border p-6 md:flex">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl text-sidebar-foreground">GF Delights</span>
        </Link>
        <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-gold">Console admin</div>

        <nav className="mt-10 flex flex-col gap-1">
          {navItems.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors " +
                  (active
                    ? "bg-sidebar-accent text-gold"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground")
                }
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          className="mt-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-sidebar-foreground/60 hover:text-gold"
        >
          <ArrowLeft className="h-3 w-3" /> Retour boutique
        </Link>
      </aside>

      <main className="flex-1 bg-background text-foreground">
        <Outlet />
      </main>
    </div>
  );
}

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Package, Heart, MapPin, LogOut, ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { useRole } from "@/hooks/useAuth";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Mon compte — GF Delights" },
      { name: "description", content: "Suivez vos commandes, favoris et adresses GF Delights." },
    ],
  }),
  component: AccountPage,
});

const ORDERS = [
  { id: "#GF-2418", date: "21 mai 2026", total: 48.6, status: "Livrée", items: 4 },
  { id: "#GF-2387", date: "08 mai 2026", total: 22.4, status: "Livrée", items: 2 },
  { id: "#GF-2301", date: "14 avril 2026", total: 76.1, status: "Livrée", items: 6 },
];

const tabs = [
  { id: "orders", label: "Commandes", icon: Package },
  { id: "favorites", label: "Favoris", icon: Heart },
  { id: "addresses", label: "Adresses", icon: MapPin },
] as const;

function AccountPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("orders");
  const favs = PRODUCTS.slice(0, 3);
  const navigate = useNavigate();
  const { user, loading } = useRole();

  useEffect(() => {
    if (!loading && !user) {
      navigate({ to: "/login", search: { redirect: "/account" }, replace: true });
    }
  }, [loading, user, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="text-xs uppercase tracking-[0.3em] text-secondary">Espace personnel</div>
        <h1 className="mt-3 font-display text-5xl text-primary">Bonjour, {user?.user_metadata?.full_name ?? user?.email ?? "client"}.</h1>
        <p className="mt-3 text-muted-foreground">{user?.email ?? "client@example.com"} · Cliente depuis 2024</p>

        <div className="mt-12 grid gap-10 md:grid-cols-[240px_1fr]">
          <aside className="rounded-md border border-border bg-card p-4">
            <nav className="flex flex-col gap-1">
              {tabs.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={
                      "flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors " +
                      (active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-primary")
                    }
                  >
                    <span className="flex items-center gap-3">
                      <t.icon className="h-4 w-4" />
                      {t.label}
                    </span>
                    <ChevronRight className="h-3 w-3 opacity-60" />
                  </button>
                );
              })}
            </nav>
            <Link
              to="/"
              className="mt-6 flex items-center gap-2 border-t border-border px-3 pt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary"
            >
              <LogOut className="h-3 w-3" /> Déconnexion
            </Link>
          </aside>

          <section>
            {tab === "orders" && (
              <div className="rounded-md border border-border bg-card">
                <header className="flex items-center justify-between border-b border-border px-6 py-4">
                  <h2 className="font-display text-2xl text-primary">Historique de commandes</h2>
                  <span className="text-xs text-muted-foreground">{ORDERS.length} commandes</span>
                </header>
                <ul className="divide-y divide-border">
                  {ORDERS.map((o) => (
                    <li key={o.id} className="flex items-center justify-between px-6 py-5">
                      <div>
                        <div className="font-mono text-sm text-primary">{o.id}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{o.date} · {o.items} articles</div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{o.status}</span>
                        <span className="font-display text-lg text-primary">{o.total.toFixed(2)} €</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === "favorites" && (
              <div className="grid gap-6 sm:grid-cols-3">
                {favs.map((p) => (
                  <Link
                    key={p.id}
                    to="/products/$id"
                    params={{ id: p.id }}
                    className="group block overflow-hidden rounded-md border border-border bg-card"
                  >
                    <div className="aspect-square overflow-hidden bg-muted">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="p-4">
                      <div className="font-display text-lg text-primary">{p.name}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{p.price.toFixed(2)} €</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {tab === "addresses" && (
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  { name: "Domicile", body: "12 rue des Levains\n75011 Paris, France", primary: true },
                  { name: "Bureau", body: "8 av. de l'Opéra\n75001 Paris, France" },
                ].map((a) => (
                  <div key={a.name} className="rounded-md border border-border bg-card p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl text-primary">{a.name}</h3>
                      {a.primary && (
                        <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-primary">
                          Par défaut
                        </span>
                      )}
                    </div>
                    <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{a.body}</p>
                  </div>
                ))}
                <button className="rounded-md border border-dashed border-border p-6 text-sm text-muted-foreground hover:border-primary hover:text-primary">
                  + Ajouter une adresse
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

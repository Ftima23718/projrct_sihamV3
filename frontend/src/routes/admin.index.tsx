import { createFileRoute } from "@tanstack/react-router";
import { PRODUCTS } from "@/lib/products";
import { TrendingUp, Package, ShoppingBag, Euro } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

const orders = [
  { id: "#10421", customer: "Camille Roux", total: 48.6, status: "Livrée" },
  { id: "#10420", customer: "Jean Mercier", total: 22.4, status: "Expédiée" },
  { id: "#10419", customer: "Sofia Lambert", total: 76.1, status: "En préparation" },
  { id: "#10418", customer: "Yanis Bertin", total: 14.9, status: "En attente" },
  { id: "#10417", customer: "Léa Dupont", total: 39.0, status: "Livrée" },
];

const stats = [
  { label: "Revenu (30j)", value: "12 480 €", icon: Euro, trend: "+12,4%" },
  { label: "Commandes", value: "342", icon: ShoppingBag, trend: "+5,1%" },
  { label: "Produits actifs", value: String(PRODUCTS.length), icon: Package, trend: "—" },
  { label: "Panier moyen", value: "36,5 €", icon: TrendingUp, trend: "+2,3%" },
];

const chart = [40, 65, 50, 78, 60, 92, 70, 85, 95, 80, 110, 120];

function AdminDashboard() {
  const max = Math.max(...chart);
  return (
    <div className="p-8 md:p-12">
      <header className="flex items-end justify-between border-b border-border pb-6">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-secondary">Console</div>
          <h1 className="mt-2 font-display text-4xl text-primary">Tableau de bord</h1>
        </div>
        <div className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</span>
              <s.icon className="h-4 w-4 text-gold" />
            </div>
            <div className="mt-4 font-display text-3xl text-primary">{s.value}</div>
            <div className="mt-1 text-xs text-secondary">{s.trend}</div>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-md border border-border bg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-primary">Revenus mensuels</h2>
            <span className="text-xs text-muted-foreground">12 derniers mois</span>
          </div>
          <div className="mt-8 flex h-48 items-end gap-2">
            {chart.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-primary to-secondary transition-all hover:from-secondary hover:to-gold"
                  style={{ height: `${(v / max) * 100}%` }}
                />
                <span className="text-[10px] text-muted-foreground">
                  {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-border bg-card p-6">
          <h2 className="font-display text-xl text-primary">Stock critique</h2>
          <ul className="mt-4 divide-y divide-border">
            {PRODUCTS.slice().sort((a, b) => a.stock - b.stock).slice(0, 4).map((p) => (
              <li key={p.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="text-sm text-primary">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.category}</div>
                </div>
                <span
                  className={
                    "rounded-full px-2 py-0.5 text-xs " +
                    (p.stock < 30 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")
                  }
                >
                  {p.stock}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-8 rounded-md border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="font-display text-xl text-primary">Commandes récentes</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-secondary">5 dernières</span>
        </div>
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <tr>
              <th className="px-6 py-3">Réf.</th>
              <th className="px-6 py-3">Client</th>
              <th className="px-6 py-3">Total</th>
              <th className="px-6 py-3">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.map((o) => (
              <tr key={o.id} className="text-primary">
                <td className="px-6 py-4 font-mono text-xs">{o.id}</td>
                <td className="px-6 py-4">{o.customer}</td>
                <td className="px-6 py-4">{o.total.toFixed(2)} €</td>
                <td className="px-6 py-4">
                  <StatusBadge status={o.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    "Livrée": "bg-secondary/15 text-secondary",
    "Expédiée": "bg-gold/20 text-primary",
    "En préparation": "bg-primary/10 text-primary",
    "En attente": "bg-muted text-muted-foreground",
  };
  return (
    <span className={"rounded-full px-2.5 py-1 text-xs " + (map[status] ?? "bg-muted")}>{status}</span>
  );
}

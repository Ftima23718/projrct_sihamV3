import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/admin/orders")({
  component: AdminOrders,
});

const ORDERS = [
  { id: "#10421", customer: "Camille Roux", email: "camille@example.com", date: "24 mai 2026", total: 48.6, items: 4, status: "Livrée" },
  { id: "#10420", customer: "Jean Mercier", email: "jean.m@example.com", date: "24 mai 2026", total: 22.4, items: 2, status: "Expédiée" },
  { id: "#10419", customer: "Sofia Lambert", email: "sofia.l@example.com", date: "23 mai 2026", total: 76.1, items: 6, status: "En préparation" },
  { id: "#10418", customer: "Yanis Bertin", email: "yanis@example.com", date: "23 mai 2026", total: 14.9, items: 1, status: "En attente" },
  { id: "#10417", customer: "Léa Dupont", email: "lea.d@example.com", date: "22 mai 2026", total: 39.0, items: 3, status: "Livrée" },
  { id: "#10416", customer: "Marc Olivier", email: "marc.o@example.com", date: "21 mai 2026", total: 18.5, items: 2, status: "Livrée" },
  { id: "#10415", customer: "Inès Picard", email: "ines.p@example.com", date: "20 mai 2026", total: 64.3, items: 5, status: "Annulée" },
];

const STATUSES = ["Toutes", "En attente", "En préparation", "Expédiée", "Livrée", "Annulée"] as const;

function AdminOrders() {
  const [filter, setFilter] = useState<(typeof STATUSES)[number]>("Toutes");
  const filtered = filter === "Toutes" ? ORDERS : ORDERS.filter((o) => o.status === filter);

  return (
    <div className="p-8 md:p-12">
      <header className="border-b border-border pb-6">
        <div className="text-xs uppercase tracking-[0.3em] text-secondary">Ventes</div>
        <h1 className="mt-2 font-display text-4xl text-primary">Commandes</h1>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={
              "rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.2em] transition-colors " +
              (filter === s
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary hover:text-primary")
            }
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <tr>
              <th className="px-6 py-3">Réf.</th>
              <th className="px-6 py-3">Client</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Articles</th>
              <th className="px-6 py-3">Total</th>
              <th className="px-6 py-3">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((o) => (
              <tr key={o.id} className="text-primary">
                <td className="px-6 py-4 font-mono text-xs">{o.id}</td>
                <td className="px-6 py-4">
                  <div>{o.customer}</div>
                  <div className="text-xs text-muted-foreground">{o.email}</div>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{o.date}</td>
                <td className="px-6 py-4">{o.items}</td>
                <td className="px-6 py-4">{o.total.toFixed(2)} €</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

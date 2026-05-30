import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/categories")({
  component: AdminCategories,
});

function AdminCategories() {
  const [items, setItems] = useState<string[]>([...CATEGORIES]);
  const [input, setInput] = useState("");

  function add() {
    const v = input.trim();
    if (!v || items.includes(v)) return;
    setItems([...items, v]);
    setInput("");
  }

  return (
    <div className="p-8 md:p-12">
      <header className="border-b border-border pb-6">
        <div className="text-xs uppercase tracking-[0.3em] text-secondary">Organisation</div>
        <h1 className="mt-2 font-display text-4xl text-primary">Catégories</h1>
      </header>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-md border border-border bg-card p-6">
          <h2 className="font-display text-xl text-primary">Ajouter une catégorie</h2>
          <div className="mt-4 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex. Snacks salés"
              className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-secondary"
            />
            <button
              onClick={add}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 text-sm text-primary-foreground hover:opacity-90"
            >
              <Plus className="h-4 w-4" /> Ajouter
            </button>
          </div>

          <ul className="mt-6 divide-y divide-border">
            {items.map((c) => {
              const count = PRODUCTS.filter((p) => p.category === c).length;
              return (
                <li key={c} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-primary">{c}</div>
                    <div className="text-xs text-muted-foreground">{count} produit{count > 1 ? "s" : ""}</div>
                  </div>
                  <button
                    onClick={() => setItems(items.filter((i) => i !== c))}
                    className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-6">
          <h2 className="font-display text-xl text-primary">Répartition</h2>
          <div className="mt-6 space-y-4">
            {items.map((c) => {
              const count = PRODUCTS.filter((p) => p.category === c).length;
              const pct = (count / Math.max(PRODUCTS.length, 1)) * 100;
              return (
                <div key={c}>
                  <div className="flex justify-between text-sm">
                    <span className="text-primary">{c}</span>
                    <span className="text-muted-foreground">{count}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary"
                      style={{ width: `${Math.max(pct, 4)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

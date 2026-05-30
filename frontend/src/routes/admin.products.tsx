import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PRODUCTS, type Product } from "@/lib/products";
import { Pencil, Trash2, Plus, X } from "lucide-react";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

function AdminProducts() {
  const [items, setItems] = useState<Product[]>(PRODUCTS);
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);

  function save(p: Product) {
    setItems((cur) => {
      const exists = cur.some((c) => c.id === p.id);
      return exists ? cur.map((c) => (c.id === p.id ? p : c)) : [p, ...cur];
    });
    setOpen(false);
    setEditing(null);
  }

  return (
    <div className="p-8 md:p-12">
      <header className="flex items-end justify-between border-b border-border pb-6">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-secondary">Catalogue</div>
          <h1 className="mt-2 font-display text-4xl text-primary">Produits</h1>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> Nouveau produit
        </button>
      </header>

      <div className="mt-8 overflow-hidden rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <tr>
              <th className="px-6 py-3">Produit</th>
              <th className="px-6 py-3">Catégorie</th>
              <th className="px-6 py-3">Prix</th>
              <th className="px-6 py-3">Stock</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="h-10 w-10 rounded object-cover" />
                    <div>
                      <div className="text-primary">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.weight}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{p.category}</td>
                <td className="px-6 py-4 text-primary">{p.price.toFixed(2)} €</td>
                <td className="px-6 py-4">
                  <span
                    className={
                      "rounded-full px-2 py-0.5 text-xs " +
                      (p.stock < 30 ? "bg-destructive/10 text-destructive" : "bg-secondary/15 text-secondary")
                    }
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditing(p);
                        setOpen(true);
                      }}
                      className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-primary"
                      aria-label="Modifier"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setItems((cur) => cur.filter((c) => c.id !== p.id))}
                      className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <ProductDrawer
          product={editing}
          onClose={() => {
            setOpen(false);
            setEditing(null);
          }}
          onSave={save}
        />
      )}
    </div>
  );
}

function ProductDrawer({
  product,
  onClose,
  onSave,
}: {
  product: Product | null;
  onClose: () => void;
  onSave: (p: Product) => void;
}) {
  const [form, setForm] = useState<Product>(
    product ?? {
      id: `new-${Date.now()}`,
      name: "",
      category: "Boulangerie",
      price: 0,
      stock: 0,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
      shortDescription: "",
      description: "",
      weight: "",
    }
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-foreground/30 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="font-display text-2xl text-primary">
            {product ? "Modifier le produit" : "Nouveau produit"}
          </h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
          }}
          className="flex flex-1 flex-col gap-4 overflow-y-auto p-6"
        >
          <Field label="Nom">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Catégorie">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Product["category"] })}
              className="input"
            >
              {["Boulangerie","Biscuits","Petit-déjeuner","Pâtes","Farines","Chocolat"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Prix (€)">
              <input
                type="number"
                step="0.1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })}
                className="input"
              />
            </Field>
            <Field label="Stock">
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) })}
                className="input"
              />
            </Field>
          </div>
          <Field label="Format / Poids">
            <input
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Description courte">
            <input
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Description">
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input"
            />
          </Field>

          <div className="mt-auto flex gap-3 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-border py-2.5 text-sm text-primary hover:bg-muted"
            >
              Annuler
            </button>
            <button className="flex-1 rounded-full bg-primary py-2.5 text-sm text-primary-foreground hover:opacity-90">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
      <style>{`.input{width:100%;border:1px solid var(--border);background:var(--card);padding:0.6rem 0.75rem;border-radius:0.375rem;font-size:0.875rem;outline:none;color:var(--foreground);}.input:focus{border-color:var(--secondary);}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

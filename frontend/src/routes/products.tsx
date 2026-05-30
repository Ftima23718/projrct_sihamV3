import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES, type Category } from "@/lib/products";
import { Search } from "lucide-react";

type ProductsSearch = { category?: Category; q?: string };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): ProductsSearch => ({
    category: (search.category as Category) || undefined,
    q: (search.q as string) || undefined,
  }),
  head: () => ({
    meta: [
      { title: "Boutique sans gluten — GF Delights" },
      {
        name: "description",
        content: "Parcourez notre sélection complète de produits sans gluten : pain, biscuits, pâtes, farines et chocolat.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q ?? "");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category && p.category !== category) return false;
      if (query && !`${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [category, query]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="text-xs uppercase tracking-[0.3em] text-secondary">Boutique</div>
          <h1 className="mt-3 font-display text-5xl text-primary md:text-6xl">
            La maison sans gluten
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {filtered.length} référence{filtered.length > 1 ? "s" : ""} disponible{filtered.length > 1 ? "s" : ""} —
            chaque produit est sélectionné à la main par notre équipe.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          {/* Filters */}
          <aside className="md:sticky md:top-24 md:self-start">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  navigate({ search: { category, q: e.target.value || undefined } });
                }}
                placeholder="Rechercher…"
                className="w-full rounded-full border border-border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
              />
            </div>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Catégories
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => navigate({ search: { q: query || undefined } })}
                    className={
                      "transition-colors " +
                      (!category ? "text-primary" : "text-muted-foreground hover:text-primary")
                    }
                  >
                    Tous les produits
                  </button>
                </li>
                {CATEGORIES.map((c) => (
                  <li key={c}>
                    <button
                      onClick={() => navigate({ search: { category: c, q: query || undefined } })}
                      className={
                        "transition-colors " +
                        (category === c
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary")
                      }
                    >
                      {c}
                      {category === c && (
                        <span className="ml-2 inline-block h-1 w-1 rounded-full bg-gold align-middle" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Grid */}
          <div>
            {filtered.length === 0 ? (
              <div className="rounded-md border border-border bg-card p-12 text-center">
                <div className="font-display text-2xl text-primary">Aucun produit trouvé</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Essayez une autre catégorie ou un autre mot-clé.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

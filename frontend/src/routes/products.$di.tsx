import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, PRODUCTS } from "@/lib/products";
import { cart } from "@/lib/cart-store";
import { Minus, Plus, Check } from "lucide-react";

export const Route = createFileRoute("/products/$di")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — GF Delights` },
          { name: "description", content: loaderData.shortDescription },
          { property: "og:title", content: `${loaderData.name} — GF Delights` },
          { property: "og:description", content: loaderData.shortDescription },
          { property: "og:image", content: loaderData.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl text-primary">Produit introuvable</h1>
        <Link to="/products" className="mt-6 inline-block text-secondary underline">
          Retour à la boutique
        </Link>
      </div>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-6 py-10">
        <nav className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <Link to="/" className="hover:text-primary">Maison</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-primary">Boutique</Link>
          <span className="mx-2">/</span>
          <span className="text-primary">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-md bg-muted">
            <img
              src={product.image}
              alt={product.name}
              width={1000}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.3em] text-secondary">
              {product.category}
            </span>
            <h1 className="mt-3 font-display text-5xl leading-tight text-primary">
              {product.name}
            </h1>
            <p className="mt-4 text-muted-foreground">{product.shortDescription}</p>

            <div className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-4xl text-primary">{product.price.toFixed(2)} €</span>
              <span className="text-sm text-muted-foreground">/ {product.weight}</span>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-border bg-card">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-primary"
                  aria-label="Diminuer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-primary"
                  aria-label="Augmenter"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => {
                  cart.add(product.id, qty);
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1800);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-7 text-sm tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Ajouté au panier
                  </>
                ) : (
                  "Ajouter au panier"
                )}
              </button>
            </div>

            <div className="mt-10 border-t border-border pt-8">
              <h2 className="font-display text-xl text-primary">Description</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{product.description}</p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Stock</dt>
                <dd className="mt-1 text-primary">{product.stock} unités</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Format</dt>
                <dd className="mt-1 text-primary">{product.weight}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Origine</dt>
                <dd className="mt-1 text-primary">France</dd>
              </div>
            </dl>
          </div>
        </div>

        <section className="mt-24">
          <h2 className="font-display text-3xl text-primary">Vous aimerez aussi</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      <SiteFooter />
    </div>
  );
}

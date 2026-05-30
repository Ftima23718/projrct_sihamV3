import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { cart, useCart } from "@/lib/cart-store";
import { Minus, Plus, X } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Panier — GF Delights" }] }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal } = useCart();
  const shipping = subtotal > 0 ? (subtotal >= 50 ? 0 : 5.9) : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="text-xs uppercase tracking-[0.3em] text-secondary">Commande</div>
        <h1 className="mt-3 font-display text-5xl text-primary">Votre panier</h1>

        {lines.length === 0 ? (
          <div className="mt-12 rounded-md border border-border bg-card p-16 text-center">
            <p className="font-display text-2xl text-primary">Votre panier est vide.</p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90"
            >
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="divide-y divide-border border-y border-border">
              {lines.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-5 py-6">
                  <Link
                    to="/products/$id"
                    params={{ id: product.id }}
                    className="h-28 w-24 shrink-0 overflow-hidden rounded-md bg-muted"
                  >
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          to="/products/$id"
                          params={{ id: product.id }}
                          className="font-display text-xl text-primary hover:text-secondary"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                          {product.category} · {product.weight}
                        </div>
                      </div>
                      <button
                        onClick={() => cart.remove(product.id)}
                        className="text-muted-foreground hover:text-destructive"
                        aria-label="Retirer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          onClick={() => cart.setQty(product.id, qty - 1)}
                          className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-primary"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-sm">{qty}</span>
                        <button
                          onClick={() => cart.setQty(product.id, qty + 1)}
                          className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-primary"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="font-display text-lg text-primary">
                        {(product.price * qty).toFixed(2)} €
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-md border border-border bg-card p-6">
              <h2 className="font-display text-2xl text-primary">Récapitulatif</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Sous-total</dt>
                  <dd>{subtotal.toFixed(2)} €</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Livraison</dt>
                  <dd>{shipping === 0 ? "Offerte" : `${shipping.toFixed(2)} €`}</dd>
                </div>
                <div className="mt-4 flex justify-between border-t border-border pt-4 font-display text-xl text-primary">
                  <dt>Total</dt>
                  <dd>{total.toFixed(2)} €</dd>
                </div>
              </dl>
              {subtotal < 50 && (
                <p className="mt-4 text-xs text-muted-foreground">
                  Plus que {(50 - subtotal).toFixed(2)} € pour la livraison offerte.
                </p>
              )}
              <Link
                to="/checkout"
                className="mt-6 block w-full rounded-full bg-primary py-3 text-center text-sm tracking-wide text-primary-foreground hover:opacity-90"
              >
                Passer au paiement
              </Link>
              <Link
                to="/products"
                className="mt-3 block text-center text-xs uppercase tracking-[0.25em] text-secondary hover:text-primary"
              >
                Continuer mes achats
              </Link>
            </aside>
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

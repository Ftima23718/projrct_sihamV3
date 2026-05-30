import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { cart, useCart } from "@/lib/cart-store";
import { Check, CreditCard, Truck, UserRound } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Paiement — GF Delights" },
      { name: "description", content: "Finalisez votre commande GF Delights en toute sécurité." },
    ],
  }),
  component: CheckoutPage,
});

const steps = [
  { id: 1, label: "Identité", icon: UserRound },
  { id: 2, label: "Livraison", icon: Truck },
  { id: 3, label: "Paiement", icon: CreditCard },
] as const;

function CheckoutPage() {
  const { lines, subtotal } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const shipping = subtotal >= 50 ? 0 : 5.9;
  const total = subtotal + shipping;

  if (lines.length === 0 && !done) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h1 className="font-display text-4xl text-primary">Votre panier est vide.</h1>
          <Link
            to="/products"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90"
          >
            Voir la boutique
          </Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Check className="h-7 w-7" />
          </div>
          <div className="mt-6 text-xs uppercase tracking-[0.3em] text-secondary">Commande confirmée</div>
          <h1 className="mt-3 font-display text-5xl text-primary">Merci, à très vite.</h1>
          <p className="mt-5 text-muted-foreground">
            Votre commande <span className="font-mono text-primary">#GF-{Math.floor(Math.random() * 9000 + 1000)}</span> a été enregistrée.
            Un email de confirmation vient de partir.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/account" className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90">
              Voir mes commandes
            </Link>
            <Link to="/products" className="rounded-full border border-border px-6 py-3 text-sm text-primary hover:border-primary">
              Continuer mes achats
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="text-xs uppercase tracking-[0.3em] text-secondary">Finalisation</div>
        <h1 className="mt-3 font-display text-5xl text-primary">Paiement</h1>

        <ol className="mt-10 flex items-center gap-3 md:gap-6">
          {steps.map((s, i) => {
            const active = step === s.id;
            const completed = step > s.id;
            return (
              <li key={s.id} className="flex flex-1 items-center gap-3">
                <div
                  className={
                    "flex h-9 w-9 items-center justify-center rounded-full text-xs transition-colors " +
                    (active || completed
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground")
                  }
                >
                  {completed ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                </div>
                <span className={"hidden text-xs uppercase tracking-[0.2em] sm:inline " + (active ? "text-primary" : "text-muted-foreground")}>
                  {s.label}
                </span>
                {i < steps.length - 1 && <span className="h-px flex-1 bg-border" />}
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (step < 3) setStep((s) => s + 1);
              else {
                cart.clear();
                setDone(true);
              }
            }}
            className="rounded-md border border-border bg-card p-8"
          >
            {step === 1 && (
              <div className="grid gap-5">
                <Section title="Vos coordonnées" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Input label="Prénom" required />
                  <Input label="Nom" required />
                </div>
                <Input label="Email" type="email" required />
                <Input label="Téléphone" type="tel" />
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5">
                <Section title="Adresse de livraison" />
                <Input label="Adresse" required />
                <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
                  <Input label="Code postal" required />
                  <Input label="Ville" required />
                </div>
                <Input label="Pays" defaultValue="France" />
                <div className="mt-2 grid gap-3">
                  <Radio name="ship" label="Livraison standard · 3-5 jours" sub={shipping === 0 ? "Offerte" : `${shipping.toFixed(2)} €`} defaultChecked />
                  <Radio name="ship" label="Livraison express · 24h" sub="12,90 €" />
                  <Radio name="ship" label="Retrait atelier Paris 11e" sub="Gratuit" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5">
                <Section title="Carte bancaire" />
                <Input label="Nom du titulaire" required />
                <Input label="Numéro de carte" placeholder="4242 4242 4242 4242" required />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Input label="Expiration" placeholder="MM/AA" required />
                  <Input label="CVC" placeholder="123" required />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Paiement de démonstration — aucune transaction réelle.
                </p>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary"
                >
                  ← Retour
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate({ to: "/cart" })}
                  className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary"
                >
                  ← Modifier le panier
                </button>
              )}
              <button
                type="submit"
                className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90"
              >
                {step < 3 ? "Continuer" : `Payer ${total.toFixed(2)} €`}
              </button>
            </div>
          </form>

          <aside className="h-fit rounded-md border border-border bg-card p-6">
            <h2 className="font-display text-2xl text-primary">Récapitulatif</h2>
            <ul className="mt-6 space-y-4">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="flex items-center gap-3 text-sm">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded bg-muted">
                    <img src={product.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="text-primary">{product.name}</div>
                    <div className="text-xs text-muted-foreground">× {qty}</div>
                  </div>
                  <div className="text-primary">{(product.price * qty).toFixed(2)} €</div>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-2 border-t border-border pt-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Sous-total</dt>
                <dd>{subtotal.toFixed(2)} €</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Livraison</dt>
                <dd>{shipping === 0 ? "Offerte" : `${shipping.toFixed(2)} €`}</dd>
              </div>
              <div className="mt-3 flex justify-between border-t border-border pt-3 font-display text-xl text-primary">
                <dt>Total</dt>
                <dd>{total.toFixed(2)} €</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Section({ title }: { title: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.25em] text-secondary">Étape</div>
      <h2 className="mt-1 font-display text-2xl text-primary">{title}</h2>
    </div>
  );
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-secondary"
      />
    </div>
  );
}

function Radio({ name, label, sub, defaultChecked }: { name: string; label: string; sub: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-md border border-border px-4 py-3 transition-colors hover:border-primary">
      <span className="flex items-center gap-3">
        <input type="radio" name={name} defaultChecked={defaultChecked} className="accent-[oklch(var(--primary))]" />
        <span className="text-sm text-primary">{label}</span>
      </span>
      <span className="text-xs text-muted-foreground">{sub}</span>
    </label>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — GF Delights" },
      { name: "description", content: "Une question, un partenariat ? L'équipe GF Delights vous répond sous 24h." },
      { property: "og:title", content: "Contact — GF Delights" },
      { property: "og:description", content: "Écrivez-nous, nous répondons toujours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="text-xs uppercase tracking-[0.3em] text-secondary">Écrivez-nous</div>
          <h1 className="mt-3 font-display text-5xl text-primary md:text-7xl">Restons en contact.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Question sur une recette, allergie spécifique, partenariat avec un chef ?
            L'équipe GF Delights vous répond sous 24 heures ouvrées.
          </p>

          <div className="mt-14 grid gap-12 md:grid-cols-[1fr,1.4fr]">
            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email", value: "hello@gfdelights.com" },
                { icon: Phone, label: "Téléphone", value: "+33 1 23 45 67 89" },
                { icon: MapPin, label: "Atelier & retrait", value: "12 rue des Levains, 75011 Paris" },
              ].map((c) => (
                <div key={c.label} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{c.label}</div>
                    <div className="mt-1 text-primary">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-md border border-border bg-card p-8"
            >
              {sent ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Send className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-primary">Message envoyé</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Merci ! Nous vous répondrons sous 24h ouvrées à l'adresse indiquée.
                  </p>
                </div>
              ) : (
                <div className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Prénom" required />
                    <Field label="Nom" required />
                  </div>
                  <Field label="Email" type="email" required />
                  <Field label="Sujet" />
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Message</label>
                    <textarea
                      required
                      rows={5}
                      className="mt-2 w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-secondary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90"
                  >
                    <Send className="h-4 w-4" /> Envoyer le message
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Field({ label, type = "text", required = false }: { label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input
        type={type}
        required={required}
        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-secondary"
      />
    </div>
  );
}

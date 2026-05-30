import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Leaf, Wheat, HandHeart, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — GF Delights" },
      { name: "description", content: "Découvrez l'histoire de GF Delights, épicerie premium dédiée aux produits sans gluten d'exception." },
      { property: "og:title", content: "À propos — GF Delights" },
      { property: "og:description", content: "Notre mission : rendre le sans gluten exceptionnel, sans compromis sur le goût." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Leaf, title: "Artisanat", text: "Producteurs sélectionnés un à un, recettes pétries à la main." },
  { icon: Wheat, title: "Sans gluten, sans compromis", text: "Mélanges de farines nobles : riz, sarrasin, teff, amande." },
  { icon: HandHeart, title: "Local & responsable", text: "Circuits courts, emballages compostables, zéro plastique." },
  { icon: Sparkles, title: "Le goût d'abord", text: "Si ce n'est pas délicieux, ça ne rentre pas dans nos rayons." },
];

function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background text-foreground">
        <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <div className="text-xs uppercase tracking-[0.3em] text-secondary">Notre maison</div>
          <h1 className="mt-3 font-display text-5xl leading-tight text-primary md:text-7xl">
            Le sans gluten,<br />comme une fête.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            GF Delights est née d'une frustration : trop de produits sans gluten se contentent
            d'être <em>acceptables</em>. Nous voulions les rendre <em>désirables</em>. Depuis 2022,
            nous parcourons la France et l'Italie pour réunir les meilleurs artisans qui élèvent
            la cuisine sans gluten au rang d'art.
          </p>
        </section>

        <section className="border-y border-border bg-cream/40">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-secondary">Manifeste</div>
              <h2 className="mt-3 font-display text-4xl text-primary">Quatre engagements.</h2>
            </div>
            <ul className="space-y-8">
              {values.map((v) => (
                <li key={v.title} className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-primary">{v.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-3">
            {[
              { k: "120+", v: "Producteurs partenaires" },
              { k: "98%", v: "Clients qui recommandent" },
              { k: "0", v: "Trace de gluten, garantie" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-6xl text-primary">{s.k}</div>
                <div className="mt-2 text-sm uppercase tracking-[0.2em] text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90"
            >
              Découvrir nos produits
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm text-primary hover:border-primary"
            >
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

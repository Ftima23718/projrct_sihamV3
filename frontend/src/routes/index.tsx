import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import hero from "@/assets/hero.jpg";
import { ArrowRight, Leaf, Wheat, Truck } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GF Delights — L'épicerie sans gluten d'exception" },
      {
        name: "description",
        content:
          "Découvrez GF Delights, l'épicerie premium dédiée aux produits sans gluten. Boulangerie artisanale, biscuits, pâtes, farines et chocolats sélectionnés avec soin.",
      },
      { property: "og:title", content: "GF Delights — L'épicerie sans gluten d'exception" },
      { property: "og:description", content: "Une sélection rare de produits sans gluten, livrés chez vous." },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-12 md:gap-8 md:py-24">
          <div className="md:col-span-6 md:pt-10">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-secondary">
              <span className="h-px w-10 bg-gold" /> Édition Printemps
            </div>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance text-primary md:text-7xl">
              Sans gluten,
              <br />
              <em className="text-secondary">jamais</em> sans goût.
            </h1>
            <p className="mt-6 max-w-md text-base text-muted-foreground">
              GF Delights réunit boulangers, chocolatiers et producteurs
              passionnés autour d'une promesse simple : une cuisine sans gluten
              digne des plus belles tables.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explorer la boutique <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="text-sm tracking-wide text-primary underline-offset-4 hover:underline"
              >
                Nouveautés de la saison
              </Link>
            </div>

            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
              {[
                { k: "120+", v: "Références" },
                { k: "48h", v: "Livraison" },
                { k: "100%", v: "Sans gluten" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-2xl text-primary">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative md:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <img
                src={hero}
                alt="Boules de pain sans gluten artisanal sur lin émeraude"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden w-56 rounded-md bg-cream p-5 shadow-[0_20px_50px_-20px_rgba(6,78,59,0.4)] md:block">
              <div className="text-xs uppercase tracking-[0.25em] text-secondary">Signature</div>
              <div className="mt-2 font-display text-xl leading-tight text-primary">
                Boule de campagne au levain
              </div>
              <div className="mt-3 font-display text-lg text-gold">7,50 €</div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-b border-border/60 bg-cream">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-3">
          {[
            { icon: Wheat, t: "Certifié sans gluten", d: "Chaque référence contrôlée à moins de 20 ppm." },
            { icon: Leaf, t: "Producteurs engagés", d: "Filières courtes, ingrédients bio quand c'est possible." },
            { icon: Truck, t: "Livraison soignée", d: "Expédition sous 48h, emballage isotherme inclus." },
          ].map((b) => (
            <div key={b.t} className="flex gap-4">
              <b.icon className="h-6 w-6 shrink-0 text-gold" />
              <div>
                <div className="font-display text-xl text-primary">{b.t}</div>
                <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-secondary">Rayons</div>
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              Explorez par catégorie
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden text-sm tracking-wide text-primary underline-offset-4 hover:underline md:inline"
          >
            Tout voir →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to="/products"
              search={{ category: c }}
              className="group rounded-md border border-border bg-card px-4 py-6 text-center transition-colors hover:border-gold hover:bg-cream"
            >
              <div className="font-display text-base text-primary">{c}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Découvrir
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-secondary">Sélection</div>
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              Les essentiels de la maison
            </h2>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-t border-border/60 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-gold">Manifeste</div>
          <p className="mt-6 font-display text-3xl leading-snug text-balance md:text-4xl">
            Vivre sans gluten ne devrait jamais signifier renoncer au plaisir.
            Notre maison existe pour rappeler qu'une farine d'amande, un cacao
            rare ou un levain patient peuvent transformer un régime en art de vivre.
          </p>
          <div className="mt-8 text-sm uppercase tracking-[0.3em] text-primary-foreground/60">
            — L'équipe GF Delights
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

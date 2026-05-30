import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">GF Delights</div>
          <p className="mt-3 max-w-sm text-sm text-primary-foreground/70">
            Une épicerie premium dédiée aux produits sans gluten — sélectionnés
            avec soin, livrés avec attention.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold">Maison</div>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/products" className="hover:text-gold">Boutique</Link></li>
            <li><Link to="/about" className="hover:text-gold">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/account" className="hover:text-gold">Mon compte</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold">Contact</div>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>hello@gfdelights.com</li>
            <li>+33 1 23 45 67 89</li>
            <li>Lun – Sam · 9h–19h</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} GF Delights. Tous droits réservés.</span>
          <span>Conçu en France · Sans gluten, jamais sans goût.</span>
        </div>
      </div>
    </footer>
  );
}

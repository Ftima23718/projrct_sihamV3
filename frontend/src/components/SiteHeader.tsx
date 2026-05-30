import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingBag, User, Search } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { useRole } from "@/hooks/useAuth";

const baseNav = [
  { to: "/", label: "Maison" },
  { to: "/products", label: "Boutique" },
  { to: "/about", label: "Maison GF" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const { count } = useCart();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const { role } = useRole();
  const nav = role === "admin" ? [...baseNav, { to: "/admin", label: "Admin" }] : baseNav;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl leading-none">GF Delights</span>
          <span className="hidden text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:inline">
            Gluten-Free Market
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => {
            const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={
                  "text-sm tracking-wide transition-colors " +
                  (active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary")
                }
              >
                {n.label}
                {active && <span className="mt-1 block h-px bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/products"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-primary sm:flex"
            aria-label="Rechercher"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            to="/account"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-primary sm:flex"
            aria-label="Compte"
          >
            <User className="h-4 w-4" />
          </Link>
          <Link
            to="/cart"
            className="relative flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-sm text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Panier</span>
            {count > 0 && (
              <span className="ml-1 rounded-full bg-gold px-1.5 text-xs font-semibold text-gold-foreground">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { cart } from "@/lib/cart-store";
import { Plus } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <Link
        to="/products/$id"
        params={{ id: product.id }}
        className="relative block aspect-[4/5] overflow-hidden rounded-md bg-muted"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={1000}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-primary">
          {product.category}
        </span>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <Link
            to="/products/$id"
            params={{ id: product.id }}
            className="font-display text-xl leading-tight text-foreground transition-colors hover:text-secondary"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{product.weight}</p>
        </div>
        <div className="text-right">
          <div className="font-display text-lg text-primary">{product.price.toFixed(2)} €</div>
        </div>
      </div>

      <button
        onClick={() => cart.add(product.id)}
        className="mt-4 inline-flex items-center justify-center gap-2 self-start border-b border-gold pb-1 text-xs uppercase tracking-[0.25em] text-primary transition-opacity hover:opacity-70"
      >
        <Plus className="h-3 w-3" /> Ajouter
      </button>
    </article>
  );
}

import { useProductPanel } from "@/contexts/ProductPanelContext";
import { Product } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { openPanel } = useProductPanel();

  return (
    <button
      onClick={() => openPanel(product)}
      className={cn(
        "group text-left w-full",
        className
      )}
    >
      <div className="relative overflow-hidden rounded mb-4 bg-linen aspect-[4/5]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-500" />
        <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <span className="inline-block px-4 py-2 bg-background/90 backdrop-blur-sm text-sm rounded">
            View Details
          </span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-1">{product.tagline}</p>
      <h3 className="font-serif text-xl font-medium mb-1">{product.name}</h3>
      <p className="text-sm">From £{product.sizes[0]?.price.toLocaleString() || product.price.toLocaleString()}</p>
    </button>
  );
}

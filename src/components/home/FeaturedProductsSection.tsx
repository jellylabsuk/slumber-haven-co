import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const featuredProducts = [
  {
    id: "1",
    name: "The Mayfair",
    category: "Upholstered Bed",
    price: 1299,
    salePrice: 999,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
    colors: ["#D4B896", "#8B7355", "#4A4A4A", "#E8E4DE"],
    href: "/beds/mayfair",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "2",
    name: "The Kensington",
    category: "Ottoman Bed",
    price: 1599,
    salePrice: null,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800&auto=format&fit=crop",
    colors: ["#2C3E50", "#8B7355", "#E8E4DE"],
    href: "/beds/kensington",
    isNew: true,
    isBestseller: false,
  },
  {
    id: "3",
    name: "The Chelsea",
    category: "Pocket Sprung Mattress",
    price: 899,
    salePrice: 699,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800&auto=format&fit=crop",
    colors: [],
    href: "/mattresses/chelsea",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "4",
    name: "The Belgravia",
    category: "Headboard",
    price: 449,
    salePrice: null,
    image: "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?q=80&w=800&auto=format&fit=crop",
    colors: ["#D4B896", "#8B7355", "#2C3E50", "#4A4A4A"],
    href: "/headboards/belgravia",
    isNew: true,
    isBestseller: false,
  },
];

export function FeaturedProductsSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-widest mb-3 block">
              Curated Selection
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">
              Featured Products
            </h2>
          </div>
          <Button asChild variant="ghost" className="self-start md:self-auto">
            <Link to="/beds" className="flex items-center gap-2">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              to={product.href}
              className="group bg-card rounded-lg overflow-hidden hover-lift premium-shadow"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && (
                    <Badge className="bg-accent text-accent-foreground font-medium">
                      New
                    </Badge>
                  )}
                  {product.isBestseller && (
                    <Badge variant="secondary" className="font-medium">
                      Bestseller
                    </Badge>
                  )}
                  {product.salePrice && (
                    <Badge className="bg-sale text-sale-foreground font-medium">
                      Sale
                    </Badge>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-sm text-muted-foreground mb-1">
                  {product.category}
                </p>
                <h3 className="font-serif text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {product.name}
                </h3>

                {/* Colors */}
                {product.colors.length > 0 && (
                  <div className="flex items-center gap-1.5 mb-3">
                    {product.colors.slice(0, 4).map((color, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    {product.colors.length > 4 && (
                      <span className="text-xs text-muted-foreground">
                        +{product.colors.length - 4}
                      </span>
                    )}
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-2">
                  {product.salePrice ? (
                    <>
                      <span className="font-semibold text-sale">
                        £{product.salePrice.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        £{product.price.toLocaleString()}
                      </span>
                    </>
                  ) : (
                    <span className="font-semibold">
                      £{product.price.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

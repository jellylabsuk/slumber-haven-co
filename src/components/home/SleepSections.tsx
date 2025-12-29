import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";

export function SleepSections() {
  const beds = products.filter(p => p.category === "beds").slice(0, 3);
  const mattresses = products.filter(p => p.category === "mattresses").slice(0, 2);
  const headboards = products.filter(p => p.category === "headboards").slice(0, 2);

  return (
    <>
      {/* For Deep Sleep - Beds */}
      <section id="deep-sleep" className="section-padding bg-background">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-16">
            <div className="max-w-2xl">
              <p className="text-xs tracking-wider-plus uppercase text-muted-foreground mb-4">
                For Deep Sleep
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4 text-balance">
                Beds built for nights that matter
              </h2>
              <p className="text-muted-foreground text-lg">
                Every frame is engineered for lasting comfort, every detail considered for your peace.
              </p>
            </div>
            <Link 
              to="/beds" 
              className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors group"
            >
              View All Beds
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {beds.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Link 
            to="/beds" 
            className="md:hidden flex items-center justify-center gap-2 mt-8 text-sm font-medium hover:text-accent transition-colors"
          >
            View All Beds
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* For Elegant Bedrooms - Mattresses */}
      <section id="elegant-bedrooms" className="section-padding bg-linen linen-texture">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-16">
            <div className="max-w-2xl">
              <p className="text-xs tracking-wider-plus uppercase text-muted-foreground mb-4">
                For Elegant Bedrooms
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4 text-balance">
                Mattresses that know your body
              </h2>
              <p className="text-muted-foreground text-lg">
                Layers of natural materials, thousands of pocket springs, all working in harmony for your deepest rest.
              </p>
            </div>
            <Link 
              to="/mattresses" 
              className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors group"
            >
              View All Mattresses
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {mattresses.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Link 
            to="/mattresses" 
            className="md:hidden flex items-center justify-center gap-2 mt-8 text-sm font-medium hover:text-accent transition-colors"
          >
            View All Mattresses
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Statement Headboards */}
      <section id="headboards" className="section-padding bg-background">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-16">
            <div className="max-w-2xl">
              <p className="text-xs tracking-wider-plus uppercase text-muted-foreground mb-4">
                For Statement Bedrooms
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4 text-balance">
                Headboards that define a room
              </h2>
              <p className="text-muted-foreground text-lg">
                Sculptural pieces that bring warmth, character, and quiet confidence to your space.
              </p>
            </div>
            <Link 
              to="/headboards" 
              className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors group"
            >
              View All Headboards
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {headboards.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Link 
            to="/headboards" 
            className="md:hidden flex items-center justify-center gap-2 mt-8 text-sm font-medium hover:text-accent transition-colors"
          >
            View All Headboards
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

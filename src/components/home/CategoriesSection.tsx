import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Beds",
    description: "Handcrafted frames in oak, upholstered & metal",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
    href: "/beds",
  },
  {
    title: "Ottoman & Storage",
    description: "Maximize space with elegant storage solutions",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800&auto=format&fit=crop",
    href: "/storage",
  },
  {
    title: "Mattresses",
    description: "Premium pocket sprung & memory foam",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800&auto=format&fit=crop",
    href: "/mattresses",
  },
  {
    title: "Headboards",
    description: "Statement pieces to transform your bedroom",
    image: "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?q=80&w=800&auto=format&fit=crop",
    href: "/headboards",
  },
];

export function CategoriesSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our curated collection of premium bedroom furniture, 
            designed for comfort and built to last.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.title}
              to={category.href}
              className="group relative overflow-hidden rounded-lg bg-card hover-lift premium-shadow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <h3 className="font-serif text-xl font-semibold mb-1 group-hover:translate-x-1 transition-transform">
                  {category.title}
                </h3>
                <p className="text-sm text-primary-foreground/80 mb-3">
                  {category.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

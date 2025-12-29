import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { getProductsByCategory } from "@/data/products";
import { Product } from "@/contexts/CartContext";

const categoryInfo: Record<string, { title: string; tagline: string; description: string }> = {
  beds: {
    title: "Beds",
    tagline: "Built for nights that matter",
    description: "Discover our collection of handcrafted beds, each designed to transform your bedroom into a sanctuary of rest.",
  },
  mattresses: {
    title: "Mattresses",
    tagline: "The foundation of perfect sleep",
    description: "Premium mattresses engineered for comfort, support, and restorative sleep night after night.",
  },
  headboards: {
    title: "Headboards",
    tagline: "Statement pieces for restful spaces",
    description: "Elegant headboards that bring character and warmth to your bedroom.",
  },
};

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const validCategory = category as Product["category"];
  const products = getProductsByCategory(validCategory);
  const info = categoryInfo[validCategory] || categoryInfo.beds;

  return (
    <Layout>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container-wide">
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              {info.tagline}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-6">
              {info.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {info.description}
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/${validCategory}/${product.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted mb-6">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground">{product.tagline}</p>
                  <p className="text-lg font-medium">From £{product.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

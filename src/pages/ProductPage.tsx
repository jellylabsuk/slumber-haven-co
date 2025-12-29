import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Check } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getProductById } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

export default function ProductPage() {
  const { category, id } = useParams<{ category: string; id: string }>();
  const product = getProductById(id || "");
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedFabric, setSelectedFabric] = useState(product?.fabrics?.[0]);
  const [selectedFirmness, setSelectedFirmness] = useState(product?.firmness?.[0]);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif mb-4">Product not found</h1>
            <Link to={`/${category}`} className="text-accent hover:underline">
              Back to {category}
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const currentPrice = selectedSize?.price || product.price;

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedSize?.name}-${selectedFabric?.name || "default"}`,
      name: product.name,
      size: selectedSize?.name || "",
      fabric: selectedFabric?.name || selectedFirmness || "",
      price: currentPrice,
      quantity: 1,
      image: product.images[0],
    });
  };

  return (
    <Layout>
      <div className="pt-24 md:pt-28">
        {/* Back link */}
        <div className="container-wide py-4">
          <Link
            to={`/${category}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to {category}
          </Link>
        </div>

        <div className="container-wide pb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={cn(
                        "w-20 h-16 rounded-md overflow-hidden border-2 transition-colors",
                        activeImage === idx ? "border-accent" : "border-transparent"
                      )}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="lg:py-8">
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-serif font-medium mb-3">
                    {product.name}
                  </h1>
                  <p className="text-xl text-muted-foreground mb-4">{product.tagline}</p>
                  <p className="text-2xl font-medium">£{currentPrice.toLocaleString()}</p>
                </div>

                <p className="text-muted-foreground leading-relaxed">{product.description}</p>

                {/* Size Selector */}
                <div>
                  <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size.name}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "px-6 py-3 rounded-md border text-sm font-medium transition-all",
                          selectedSize?.name === size.name
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border hover:border-foreground"
                        )}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fabric Selector */}
                {product.fabrics && (
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-4">
                      Fabric: {selectedFabric?.name}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {product.fabrics.map((fabric) => (
                        <button
                          key={fabric.name}
                          onClick={() => setSelectedFabric(fabric)}
                          className={cn(
                            "w-12 h-12 rounded-full border-2 transition-all relative",
                            selectedFabric?.name === fabric.name
                              ? "border-foreground scale-110"
                              : "border-border hover:scale-105"
                          )}
                          style={{ backgroundColor: fabric.color }}
                          title={fabric.name}
                        >
                          {selectedFabric?.name === fabric.name && (
                            <Check className="w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-md" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Firmness Selector */}
                {product.firmness && (
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Firmness</h3>
                    <div className="flex flex-wrap gap-3">
                      {product.firmness.map((firmness) => (
                        <button
                          key={firmness}
                          onClick={() => setSelectedFirmness(firmness)}
                          className={cn(
                            "px-6 py-3 rounded-md border text-sm font-medium transition-all",
                            selectedFirmness === firmness
                              ? "border-accent bg-accent text-accent-foreground"
                              : "border-border hover:border-foreground"
                          )}
                        >
                          {firmness}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add to Cart */}
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="w-full py-6 text-base"
                >
                  Add to Cart — £{currentPrice.toLocaleString()}
                </Button>

                {/* Features */}
                <div className="pt-8 border-t border-border">
                  <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Features</h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                        <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

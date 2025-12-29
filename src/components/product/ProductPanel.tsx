import { useState } from "react";
import { X, Shield, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProductPanel } from "@/contexts/ProductPanelContext";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

export function ProductPanel() {
  const { isOpen, product, closePanel } = useProductPanel();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedFabric, setSelectedFabric] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  const currentPrice = product.sizes[selectedSize]?.price || product.price;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      size: product.sizes[selectedSize]?.name || "Standard",
      fabric: product.fabrics?.[selectedFabric]?.name || "Default",
      price: currentPrice,
      quantity: 1,
      image: product.images[0],
    });
    closePanel();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-foreground/30 backdrop-blur-sm z-50 transition-opacity duration-500",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={closePanel}
      />

      {/* Panel */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-background transition-all duration-700 ease-out-expo overflow-y-auto",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        )}
      >
        {/* Close button */}
        <button
          onClick={closePanel}
          className="fixed top-6 right-6 z-10 p-3 bg-background/80 backdrop-blur-sm rounded-full hover:bg-secondary transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="min-h-screen grid lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="relative bg-linen">
            <div className="sticky top-0 h-screen flex items-center justify-center p-8">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="max-w-full max-h-[80vh] object-contain animate-fade-in"
              />
              {product.images.length > 1 && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-colors",
                        i === selectedImage ? "bg-foreground" : "bg-foreground/30"
                      )}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center p-8 lg:p-16 xl:p-24">
            <div className="max-w-lg">
              <p className="text-sm text-muted-foreground mb-2 animate-fade-up">{product.tagline}</p>
              <h1 className="font-serif text-4xl lg:text-5xl font-medium mb-4 animate-fade-up-delay-1">{product.name}</h1>
              <p className="text-muted-foreground mb-8 animate-fade-up-delay-2">{product.description}</p>

              {/* Size selector */}
              <div className="mb-6 animate-fade-up-delay-3">
                <p className="text-sm font-medium mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size, i) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(i)}
                      className={cn(
                        "px-4 py-2 text-sm border rounded transition-colors",
                        i === selectedSize
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground"
                      )}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fabric selector */}
              {product.fabrics && (
                <div className="mb-6">
                  <p className="text-sm font-medium mb-3">Fabric: {product.fabrics[selectedFabric]?.name}</p>
                  <div className="flex gap-2">
                    {product.fabrics.map((fabric, i) => (
                      <button
                        key={fabric.name}
                        onClick={() => setSelectedFabric(i)}
                        className={cn(
                          "w-10 h-10 rounded-full border-2 transition-all",
                          i === selectedFabric ? "border-foreground scale-110" : "border-transparent"
                        )}
                        style={{ backgroundColor: fabric.color }}
                        title={fabric.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Price & CTA */}
              <div className="flex items-center gap-6 mb-8">
                <span className="font-serif text-3xl">£{currentPrice.toLocaleString()}</span>
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                  Add to Selection
                </Button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                {[
                  { icon: RotateCcw, label: "60-Night Trial" },
                  { icon: Truck, label: "Free Delivery" },
                  { icon: Shield, label: "5-Year Warranty" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="text-center">
                    <Icon className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm font-medium mb-4">Features</p>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import { X, Plus, Minus, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { isOpen, closeCart, items, total, updateQuantity, updateAddOns, removeItem } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-md bg-background z-50 shadow-2xl transition-transform duration-500 ease-out-expo flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-serif text-xl">Your Selection</h2>
          <button onClick={closeCart} className="p-2 -mr-2 hover:bg-secondary rounded-full transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Your selection is empty</p>
              <Button onClick={closeCart} variant="outline">Continue Exploring</Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}-${item.fabric}`} className="flex gap-4">
                  <div className="w-24 h-24 bg-secondary rounded overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-medium truncate">{item.name}</h3>
                      <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-foreground">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.size} · {item.fabric}</p>
                    <p className="text-sm font-medium mt-1">£{item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-secondary rounded">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-secondary rounded">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add-ons */}
              {items.length > 0 && (
                <div className="pt-6 border-t border-border space-y-4">
                  <p className="text-sm font-medium">Enhance your sleep</p>
                  {[
                    { key: "protector", label: "Mattress Protector", price: 79 },
                    { key: "assembly", label: "White Glove Assembly", price: 49 },
                    { key: "warranty", label: "Extended 10-Year Warranty", price: 99 },
                  ].map((addon) => (
                    <label key={addon.key} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={items[0]?.addOns?.[addon.key as keyof typeof items[0]["addOns"]] || false}
                        onCheckedChange={(checked) => updateAddOns(items[0].id, { ...items[0].addOns, [addon.key]: checked })}
                      />
                      <span className="flex-1 text-sm">{addon.label}</span>
                      <span className="text-sm text-muted-foreground">+£{addon.price}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-linen">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Truck className="h-4 w-4" />
              <span>Free delivery within 5-7 days</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="font-medium">Total</span>
              <span className="font-serif text-xl">£{total.toLocaleString()}</span>
            </div>
            <Button className="w-full" size="lg">Secure Checkout</Button>
            <button onClick={closeCart} className="w-full text-center text-sm text-muted-foreground mt-3 hover:text-foreground transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}

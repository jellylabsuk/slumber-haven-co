import { useState, createContext, useContext, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  size: string;
  fabric: string;
  price: number;
  quantity: number;
  image: string;
  addOns?: {
    protector?: boolean;
    assembly?: boolean;
    warranty?: boolean;
  };
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "beds" | "mattresses" | "headboards";
  price: number;
  images: string[];
  sizes: { name: string; price: number }[];
  fabrics?: { name: string; color: string; image?: string }[];
  firmness?: string[];
  features: string[];
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateAddOns: (id: string, addOns: CartItem["addOns"]) => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id && i.size === item.size && i.fabric === item.fabric
      );
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.size === item.size && i.fabric === item.fabric
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
    openCart();
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const updateAddOns = (id: string, addOns: CartItem["addOns"]) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, addOns } : i)));
  };

  const total = items.reduce((sum, item) => {
    let itemTotal = item.price * item.quantity;
    if (item.addOns?.protector) itemTotal += 79;
    if (item.addOns?.assembly) itemTotal += 49;
    if (item.addOns?.warranty) itemTotal += 99;
    return sum + itemTotal;
  }, 0);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updateQuantity,
        updateAddOns,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

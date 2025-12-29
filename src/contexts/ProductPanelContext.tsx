import { useState, createContext, useContext, ReactNode } from "react";
import { Product } from "./CartContext";

interface ProductPanelContextType {
  isOpen: boolean;
  product: Product | null;
  openPanel: (product: Product) => void;
  closePanel: () => void;
}

const ProductPanelContext = createContext<ProductPanelContextType | undefined>(undefined);

export function ProductPanelProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  const openPanel = (product: Product) => {
    setProduct(product);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closePanel = () => {
    setIsOpen(false);
    document.body.style.overflow = "";
    setTimeout(() => setProduct(null), 300);
  };

  return (
    <ProductPanelContext.Provider value={{ isOpen, product, openPanel, closePanel }}>
      {children}
    </ProductPanelContext.Provider>
  );
}

export function useProductPanel() {
  const context = useContext(ProductPanelContext);
  if (!context) {
    throw new Error("useProductPanel must be used within a ProductPanelProvider");
  }
  return context;
}

import { ReactNode } from "react";
import { Header } from "./Header";
import { TrustStrip } from "./TrustStrip";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <TrustStrip />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

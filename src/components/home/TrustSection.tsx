import { Shield, Truck, RotateCcw, Heart } from "lucide-react";

export function TrustSection() {
  return (
    <section className="section-padding-sm bg-charcoal text-charcoal-foreground">
      <div className="container-wide">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: RotateCcw, title: "60-Night Trial", desc: "Sleep on it. Love it or return it." },
            { icon: Truck, title: "Free Delivery", desc: "To your room of choice, within days." },
            { icon: Shield, title: "5-Year Warranty", desc: "Complete peace of mind, guaranteed." },
            { icon: Heart, title: "Handcrafted", desc: "Made slowly, with care, in the UK." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title}>
              <Icon className="h-6 w-6 mx-auto mb-3 text-charcoal-foreground/60" />
              <h3 className="font-medium mb-1">{title}</h3>
              <p className="text-sm text-charcoal-foreground/60">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

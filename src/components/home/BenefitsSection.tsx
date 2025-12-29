import { Hammer, Leaf, Heart } from "lucide-react";

const benefits = [
  {
    icon: Hammer,
    title: "Handcrafted Quality",
    description: "Engineered to last a lifetime with premium materials and expert craftsmanship",
  },
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description: "Responsibly sourced fabrics and FSC-certified timber in every piece",
  },
  {
    icon: Heart,
    title: "Designed for Comfort",
    description: "Ergonomically designed for perfect support and deep, restorative sleep",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-12 md:py-16 border-y border-border">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <benefit.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold mb-1">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

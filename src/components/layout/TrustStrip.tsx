import { Shield, Moon, Truck } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    title: "5 Year Warranty",
    description: "Complete peace of mind",
  },
  {
    icon: Moon,
    title: "60-Night Trial",
    description: "Risk-free home trial",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "To your room of choice",
  },
];

export function TrustStrip() {
  return (
    <div className="bg-cream border-b border-border">
      <div className="container-wide">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 py-3 md:py-4">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-2 md:gap-3 text-sm"
            >
              <item.icon className="h-4 w-4 md:h-5 md:w-5 text-accent flex-shrink-0" />
              <div className="flex items-center gap-1.5 md:gap-2">
                <span className="font-medium text-foreground whitespace-nowrap">
                  {item.title}
                </span>
                <span className="hidden sm:inline text-muted-foreground">
                  – {item.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

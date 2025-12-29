import { Search, MousePointer, Moon } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Browse",
    description: "Explore our curated collection of premium beds and mattresses",
  },
  {
    icon: MousePointer,
    step: "02",
    title: "Select",
    description: "Choose your perfect size, fabric, and comfort level",
  },
  {
    icon: Moon,
    step: "03",
    title: "Sleep Better",
    description: "Enjoy free delivery and our 60-night risk-free trial",
  },
];

export function ShoppingFlowSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-widest mb-3 block">
            How It Works
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
            Three Steps to Better Sleep
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We've made finding your perfect bed simple and risk-free.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.step}
              className="relative text-center group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-border" />
              )}

              {/* Icon */}
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-cream mb-6 group-hover:bg-accent/10 transition-colors">
                <step.icon className="h-8 w-8 text-accent" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                  {step.step}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

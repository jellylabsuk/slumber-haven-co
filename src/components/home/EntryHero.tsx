import { ChevronDown } from "lucide-react";

export function EntryHero() {
  const scrollToContent = () => {
    document.getElementById("deep-sleep")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80"
          alt="Peaceful bedroom"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-xs tracking-wider-plus uppercase text-foreground/60 mb-6 animate-fade-up">
          Designed for Deep Rest
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium mb-6 animate-fade-up-delay-1 text-balance">
          Sleep that
          <br />
          <em className="font-normal">transforms</em>
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 mb-12 animate-fade-up-delay-2 max-w-lg mx-auto">
          Handcrafted beds, mattresses, and headboards for those who understand that rest is everything.
        </p>
        <button
          onClick={scrollToContent}
          className="group inline-flex flex-col items-center gap-2 animate-fade-up-delay-3"
        >
          <span className="text-sm font-medium tracking-wide">Explore Your Sleep</span>
          <ChevronDown className="h-5 w-5 animate-gentle-float" />
        </button>
      </div>
    </section>
  );
}

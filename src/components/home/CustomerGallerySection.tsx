import { Instagram } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop",
    alt: "Minimalist bedroom with neutral tones",
    username: "@sarahinteriors",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop",
    alt: "Cozy bedroom with upholstered bed",
    username: "@homewithemma",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=600&auto=format&fit=crop",
    alt: "Modern bedroom design",
    username: "@designbyjames",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=600&auto=format&fit=crop",
    alt: "Elegant master bedroom",
    username: "@thecozynest",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?q=80&w=600&auto=format&fit=crop",
    alt: "Bedroom with statement headboard",
    username: "@oaksandhome",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=600&auto=format&fit=crop",
    alt: "Light and airy bedroom",
    username: "@scandistyle",
  },
];

export function CustomerGallerySection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-widest mb-3 block">
            #RestfulBedrooms
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
            Customer Gallery
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            See how our customers style their Restful beds at home. 
            Tag us for a chance to be featured.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {galleryImages.map((image) => (
            <a
              key={image.id}
              href="#"
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-center text-primary-foreground">
                  <Instagram className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{image.username}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-accent font-medium hover:underline"
          >
            <Instagram className="h-5 w-5" />
            Follow us @restfulbeds
          </a>
        </div>
      </div>
    </section>
  );
}

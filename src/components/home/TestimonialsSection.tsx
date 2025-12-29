import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "London",
    rating: 5,
    text: "The quality of our Mayfair bed exceeded all expectations. The craftsmanship is exceptional and it's completely transformed our bedroom.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    product: "The Mayfair Bed",
  },
  {
    id: 2,
    name: "James & Emily Carter",
    location: "Manchester",
    rating: 5,
    text: "We were hesitant ordering a mattress online, but the 60-night trial gave us confidence. Best sleep we've had in years!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    product: "The Chelsea Mattress",
  },
  {
    id: 3,
    name: "David Thompson",
    location: "Edinburgh",
    rating: 5,
    text: "The ottoman storage bed is a game-changer for our small flat. Beautiful design and so much hidden storage space.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    product: "The Kensington Ottoman",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold text-gold" />
            ))}
          </div>
          <span className="text-muted-foreground text-sm font-medium block mb-2">
            Rated 4.9/5 based on 2,847 reviews
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold">
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-lg p-6 md:p-8 premium-shadow relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 h-8 w-8 text-muted/50" />

              {/* Rating */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Product */}
              <p className="text-sm text-accent font-medium mb-4">
                Purchased: {testimonial.product}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trustpilot Badge Placeholder */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-cream px-6 py-3 rounded-full">
            <span className="text-sm font-medium">Excellent</span>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-success text-success" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">on Trustpilot</span>
          </div>
        </div>
      </div>
    </section>
  );
}

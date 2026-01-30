import { Instagram, Star } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";

const SocialProof = () => {
  return (
    <section className="py-24 lg:py-32 section-blush">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-muted-foreground font-medium tracking-widest text-sm uppercase mb-4">
              Our Community
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
              Loved by <span className="text-gradient">Real Customers</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We grow through word-of-mouth and the trust of our valued customers.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Grid */}
        <ScrollReveal delay={0.1}>
          <div className="grid sm:grid-cols-3 gap-8 mb-16">
            {[
              { number: "500+", label: "Happy Customers" },
              { number: "1000+", label: "Gifts Curated" },
              { number: "100%", label: "Genuine Products" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-8 rounded-2xl bg-background/60 backdrop-blur-sm"
              >
                <div className="font-serif text-4xl md:text-5xl text-primary mb-2">
                  {stat.number}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {[
            {
              quote: "The attention to detail is exceptional. Every gift I've purchased has been beautifully presented.",
              author: "Priya S.",
              role: "Repeat Customer",
            },
            {
              quote: "classyWe made my sister's bridal hamper absolutely stunning. It was the highlight of her trousseau.",
              author: "Anita M.",
              role: "Wedding Gifting",
            },
            {
              quote: "Professional, elegant, and thoughtful. Perfect for our corporate gifting needs.",
              author: "Rahul K.",
              role: "Corporate Client",
            },
          ].map((testimonial, index) => (
            <ScrollReveal key={index} delay={0.15 + index * 0.1}>
              <div className="p-8 rounded-2xl bg-background shadow-soft h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-soft-peach text-soft-peach"
                    />
                  ))}
                </div>
                <p className="text-foreground/90 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Instagram CTA */}
        <ScrollReveal delay={0.4}>
          <div className="text-center">
            <a
              href="https://www.instagram.com/classywe_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-background rounded-full shadow-soft hover:shadow-elegant transition-all duration-300 group"
            >
              <Instagram className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
              <span className="font-medium text-foreground">
                Follow us on Instagram
              </span>
            </a>
            <p className="text-sm text-muted-foreground mt-4">
              See our latest creations and customer stories
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SocialProof;

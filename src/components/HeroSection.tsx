import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-hero overflow-hidden pt-[120px] md:pt-[140px]"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-soft-peach/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-sunset-blush/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <p className="text-muted-foreground font-medium tracking-widest text-sm uppercase mb-4 animate-fade-in">
              Premium Gifting Experience
            </p>

            {/* ⬇️ TITLE SIZE REFINED */}
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-snug mb-6 animate-slide-up">
              More Than a Gift —{" "}
              <span className="text-gradient">
                It&apos;s a Thought, Wrapped in Elegance.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl animate-slide-up-delay-1">
              Thoughtfully curated hampers and premium accessories for personal
              celebrations, corporate gifting, and unforgettable wedding
              moments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delay-2">
              <Button variant="elegant" size="xl" asChild>
                <a href="#collections">Explore Our Collections</a>
              </Button>
              <Button variant="elegant-outline" size="xl" asChild>
                <a href="#consultation">Get Gift Consultation</a>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 animate-fade-in">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 bg-gradient-to-br from-soft-peach/40 to-sunset-blush/40 rounded-2xl transform rotate-3" />
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img
                  src={heroImage}
                  alt="Premium gift boxes and elegant accessories"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

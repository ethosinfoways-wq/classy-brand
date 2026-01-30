import { Shield, Heart, Gem, Users } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: FeatureItem[] = [
  {
    icon: <Gem className="w-8 h-8" />,
    title: "Genuine Products",
    description: "Every piece is carefully sourced and verified for authenticity and quality.",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Curated with Care",
    description: "Each hamper is thoughtfully assembled to tell a story of elegance.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Premium Sourcing",
    description: "We partner with trusted artisans and suppliers for exceptional quality.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Trusted by Many",
    description: "Growing through word-of-mouth from satisfied customers and repeat buyers.",
  },
];

const WhyClassyWe = () => {
  return (
    <section id="why-us" className="py-24 lg:py-32 section-blush">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <p className="text-muted-foreground font-medium tracking-widest text-sm uppercase mb-4">
              Why Choose Us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
              The <span className="text-gradient">classyWe</span> Promise
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe gifting is an art. Every detail matters, from the quality of 
              products to the elegance of presentation.
            </p>
          </div>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.1}>
              <div className="group text-center p-8 rounded-2xl bg-background/60 backdrop-blur-sm hover:bg-background transition-all duration-500 hover:shadow-elegant h-full">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  {feature.icon}
                </div>
                
                {/* Content */}
                <h3 className="font-serif text-xl mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Trust Statement */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 lg:mt-20 text-center">
            <p className="text-muted-foreground italic font-serif text-lg md:text-xl max-w-2xl mx-auto">
              "Not mass-produced. Not ordinary. Each gift is a statement of 
              thoughtfulness and refined taste."
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WhyClassyWe;

import { Button } from "@/components/ui/button";
import { Gift, Users, Heart, Calendar } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";

const consultationServices = [
  {
    icon: <Heart className="w-6 h-6" />,
    label: "Personal Celebrations",
  },
  {
    icon: <Users className="w-6 h-6" />,
    label: "Corporate Events",
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    label: "Wedding & Bridal",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    label: "Special Occasions",
  },
];

const ConsultationSection = () => {
  return (
    <section id="consultation" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-sunset-blush/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-tr from-soft-peach/20 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <ScrollReveal>
            <div>
              <p className="text-muted-foreground font-medium tracking-widest text-sm uppercase mb-4">
                Personalized Service
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
                Gift <span className="text-gradient">Consultation</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Unsure what to gift? Our gifting experts are here to help you find 
                the perfect present that speaks volumes. Whether it's for a loved one, 
                a corporate client, or a bride-to-be, we craft recommendations tailored 
                to your needs.
              </p>

              {/* Services Tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {consultationServices.map((service) => (
                  <div
                    key={service.label}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium text-primary"
                  >
                    {service.icon}
                    <span>{service.label}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="consultation" size="xl" asChild>
                  <a href="https://www.instagram.com/classywe_" target="_blank" rel="noopener noreferrer">
                    Book a Consultation
                  </a>
                </Button>
                <Button variant="elegant-outline" size="xl" asChild>
                  <a href="#contact">Talk to Our Expert</a>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Visual Element */}
          <ScrollReveal delay={0.2}>
            <div className="relative">
              <div className="relative bg-gradient-to-br from-secondary via-sunset-blush to-soft-peach/50 rounded-3xl p-8 lg:p-12">
                {/* Decorative card */}
                <div className="bg-background rounded-2xl p-8 shadow-elegant">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <Gift className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg">How It Works</h4>
                      <p className="text-sm text-muted-foreground">Simple 3-step process</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {[
                      { step: "01", title: "Share Your Vision", desc: "Tell us about the recipient and occasion" },
                      { step: "02", title: "Get Recommendations", desc: "Receive curated gift suggestions" },
                      { step: "03", title: "Perfect Presentation", desc: "We handle the elegant packaging" },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <span className="text-3xl font-serif text-soft-peach font-semibold">
                          {item.step}
                        </span>
                        <div>
                          <h5 className="font-medium text-foreground">{item.title}</h5>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-soft-peach/30 rounded-full blur-2xl" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;

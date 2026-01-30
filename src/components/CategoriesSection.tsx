import categoryAccessories from "@/assets/category-accessories.jpg";
import categoryPersonal from "@/assets/category-personal.jpg";
import categoryCorporate from "@/assets/category-corporate.jpg";
import categoryHampers from "@/assets/category-hampers.jpg";
import categoryBridal from "@/assets/category-bridal.jpg";
import { ScrollReveal } from "@/hooks/useScrollAnimation";

interface Category {
  title: string;
  description: string;
  image: string;
}

const categories: Category[] = [
  {
    title: "Women's Accessories",
    description: "Elegant bangles, accessory organizers & refined add-ons",
    image: categoryAccessories,
  },
  {
    title: "Personal Gifting",
    description: "Thoughtfully curated gifts for every special moment",
    image: categoryPersonal,
  },
  {
    title: "Corporate Gifting",
    description: "Sophisticated gifts that leave lasting impressions",
    image: categoryCorporate,
  },
  {
    title: "Premium Hampers",
    description: "Luxurious collections crafted with care",
    image: categoryHampers,
  },
  {
    title: "Bridal Hampers",
    description: "Exquisite trousseau sets for the bride-to-be",
    image: categoryBridal,
  },
];

const CategoriesSection = () => {
  return (
    <section id="collections" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <p className="text-muted-foreground font-medium tracking-widest text-sm uppercase mb-4">
              Our Collections
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
              Curated with <span className="text-gradient">Elegance</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Each collection is thoughtfully designed to celebrate life's precious moments
              with grace and sophistication.
            </p>
          </div>
        </ScrollReveal>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 0.1}>
              <div
                className={`group card-premium rounded-2xl bg-card overflow-hidden h-full ${
                  index === 0 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="font-serif text-xl lg:text-2xl mb-2 text-foreground group-hover:text-gradient transition-all duration-300">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground text-sm lg:text-base">
                    {category.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

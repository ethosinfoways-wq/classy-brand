import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "How does the gifting process work?",
    answer:
      "Our gifting experience begins with understanding your needs. Simply reach out via our consultation form or Instagram, and our team will guide you through selecting the perfect gift. We handle curation, packaging, and delivery with utmost care to ensure your gift creates a lasting impression.",
  },
  {
    question: "Can I customize the gift hampers?",
    answer:
      "Absolutely. We specialize in personalized gifting. Whether you wish to add a personal note, select specific items for your hamper, or create an entirely bespoke gift box, we work closely with you to bring your vision to life while maintaining our signature elegance.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Orders are placed through a personalized consultation process. You may contact us via Instagram or book a gift consultation through our website. Our team will discuss your requirements, provide recommendations, and confirm your order with all the details.",
  },
  {
    question: "What occasions do you cater to?",
    answer:
      "We curate gifts for a wide range of occasions including weddings, corporate events, anniversaries, birthdays, festive celebrations, and personal milestones. Our collections are designed to suit both intimate personal gifts and large-scale corporate requirements.",
  },
  {
    question: "Do you offer corporate gifting solutions?",
    answer:
      "Yes, corporate gifting is one of our specialties. We work with businesses to create thoughtful, branded gift experiences for clients, employees, and partners. Bulk orders, custom branding, and tailored packaging options are available upon request.",
  },
  {
    question: "What is the delivery process?",
    answer:
      "Once your order is confirmed, our team ensures careful packaging and timely delivery. Delivery timelines and options are discussed during the consultation based on your location and requirements. We prioritize safe handling to preserve the premium quality of every gift.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-muted-foreground font-medium tracking-widest text-sm uppercase mb-4">
              Frequently Asked Questions
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary mb-6">
              Everything You Need to Know
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find answers to common questions about our gifting services,
              customization options, and ordering process.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border/50"
                >
                  <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-muted-pink hover:no-underline py-6 transition-colors duration-300">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQSection;

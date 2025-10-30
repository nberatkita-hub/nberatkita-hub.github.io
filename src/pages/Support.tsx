import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search, Phone, Mail, MessageCircle, Book, HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Support = () => {
  const faqs = [
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy on most items. Products must be in original condition with all accessories and packaging. Some restrictions apply to opened software and custom-built systems.",
    },
    {
      question: "Do you offer price matching?",
      answer:
        "Yes! We match prices from major competitors on identical in-stock items. Bring us a competitor's current ad or show us their online price, and we'll match it.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Standard shipping typically takes 3-5 business days. We also offer expedited shipping options including 2-day and overnight delivery. In-store pickup is available same-day for most items.",
    },
    {
      question: "Do you build custom PCs?",
      answer:
        "Absolutely! We offer professional PC building services. You can either choose from our pre-configured builds or work with our team to create a completely custom system tailored to your needs.",
    },
    {
      question: "What warranties do you offer?",
      answer:
        "All products come with manufacturer warranties. We also offer extended warranty options and our exclusive TechCare protection plans for additional coverage and support.",
    },
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Mon-Sat: 8am-8pm EST",
      action: "1-800-TECH-CENTER",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Response within 24 hours",
      action: "support@techcenter.com",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Available 24/7",
      action: "Start Chat",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">How Can We Help You?</h1>
          <p className="text-xl mb-8">Search our knowledge base or contact our support team</p>
          <div className="max-w-2xl mx-auto relative">
            <Input
              type="search"
              placeholder="Search for help articles, products, or topics..."
              className="pl-12 py-6 text-lg bg-white"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Contact Methods */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Get In Touch</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow text-center"
              >
                <method.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                <p className="text-muted-foreground mb-4">{method.description}</p>
                <p className="text-accent font-semibold text-lg">{method.action}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Topics */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Popular Help Topics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Order Tracking", "Returns & Refunds", "Product Support", "Account Help", "Shipping Info", "Technical Issues", "Warranty Claims", "Store Locations"].map(
              (topic) => (
                <div
                  key={topic}
                  className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-shadow cursor-pointer group"
                >
                  <Book className="h-8 w-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold">{topic}</h3>
                </div>
              )
            )}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold hover:text-accent">
                    <div className="flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pl-8">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Service Centers */}
        <section className="bg-muted rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Visit a Service Center</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Get hands-on help from our expert technicians at any of our 25 locations nationwide
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90">
            Find Nearest Location
          </Button>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Support;

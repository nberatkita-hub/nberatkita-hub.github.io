import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Wrench, Zap, GraduationCap, Shield, Monitor, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: "PC Repair & Diagnostics",
      description: "Expert technicians to fix hardware and software issues",
      price: "Starting at $49.99",
      features: ["Hardware diagnostics", "Software troubleshooting", "Virus removal", "Same-day service available"],
    },
    {
      icon: Zap,
      title: "Custom PC Build Service",
      description: "Let our experts build your dream PC",
      price: "Starting at $99.99",
      features: ["Professional assembly", "Cable management", "Stress testing", "90-day service warranty"],
    },
    {
      icon: GraduationCap,
      title: "Tech Training & Tutorials",
      description: "One-on-one sessions to master your devices",
      price: "$79.99 per hour",
      features: ["Software training", "Device setup", "Productivity tips", "Personalized sessions"],
    },
    {
      icon: Shield,
      title: "Data Recovery",
      description: "Recover lost or deleted files from any device",
      price: "Starting at $149.99",
      features: ["Hard drive recovery", "SSD data recovery", "RAID recovery", "No data, no charge policy"],
    },
    {
      icon: Monitor,
      title: "System Upgrade",
      description: "Upgrade your existing PC for better performance",
      price: "Starting at $29.99",
      features: ["Component installation", "Driver updates", "Performance optimization", "Compatibility check"],
    },
    {
      icon: HardDrive,
      title: "Data Transfer & Backup",
      description: "Safely transfer your data to new devices",
      price: "Starting at $59.99",
      features: ["Complete data migration", "Cloud backup setup", "External backup solutions", "Data verification"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Expert Tech Services</h1>
          <p className="text-2xl mb-8">Professional support for all your technology needs</p>
          <Button size="lg" variant="secondary" className="bg-white text-accent hover:bg-white/90">
            Schedule Service
          </Button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Services Grid */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
                <service.icon className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <p className="text-xl font-bold text-accent mb-6">{service.price}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <span className="text-accent mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full">Book Now</Button>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-muted rounded-2xl p-12 mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Our Services?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">25+</div>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">50K+</div>
              <p className="text-muted-foreground">Customers Served</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <p className="text-muted-foreground">Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <p className="text-muted-foreground">Support Available</p>
            </div>
          </div>
        </section>

        {/* Protection Plans */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Protection Plans</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-3">Basic Protection</h3>
              <p className="text-3xl font-bold text-accent mb-4">$9.99<span className="text-lg">/mo</span></p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">Priority tech support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">Annual device check-up</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">10% off repairs</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full">Select Plan</Button>
            </div>
            <div className="bg-accent text-accent-foreground p-8 rounded-lg border-2 border-accent scale-105 shadow-xl">
              <div className="text-xs font-bold mb-2">MOST POPULAR</div>
              <h3 className="text-xl font-bold mb-3">Premium Protection</h3>
              <p className="text-3xl font-bold mb-4">$19.99<span className="text-lg">/mo</span></p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span className="text-sm">Everything in Basic</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span className="text-sm">Unlimited remote support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span className="text-sm">Free data backup service</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span className="text-sm">25% off all repairs</span>
                </li>
              </ul>
              <Button variant="secondary" className="w-full bg-white text-accent hover:bg-white/90">Select Plan</Button>
            </div>
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-3">Elite Protection</h3>
              <p className="text-3xl font-bold text-accent mb-4">$29.99<span className="text-lg">/mo</span></p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">Everything in Premium</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">On-site tech support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">Priority repair queue</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm">50% off all services</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full">Select Plan</Button>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Services;

import { Navigation } from "@/components/Navigation";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { 
  Droplets, Flame, Wrench, Clock, ShieldCheck, 
  MapPin, Phone, CreditCard, CheckCircle2 
} from "lucide-react";
import plumberHero from "@assets/Screenshot_20260117-145322_(1)_1768693068235.jpg";

export default function Home() {
  const services = [
    {
      title: "Leak Repair",
      description: "Fast detection and repair of water leaks to prevent damage to your property.",
      icon: Droplets,
    },
    {
      title: "Water Heaters",
      description: "Installation and maintenance of tankless and traditional water heating systems.",
      icon: Flame,
    },
    {
      title: "Heating & Gas",
      description: "Expert furnace repair, boiler services, and gas line installations.",
      icon: Wrench,
    },
    {
      title: "24/7 Emergencies",
      description: "Round-the-clock availability for critical plumbing disasters.",
      icon: Clock,
    },
    {
      title: "Maintenance",
      description: "Preventive inspections to catch small issues before they become big problems.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent z-10" />
          <img 
            src={plumberHero} 
            alt="Professional Plumber working" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="container-width relative z-20 pt-20">
          <div className="max-w-2xl text-white animate-in slide-in-from-left-10 duration-700 fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent-foreground text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Available 24/7 for Emergencies
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-shadow">
              Quick & Reliable <br />
              <span className="text-white">Plumbing Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-lg">
              Serving Surrey & surrounding areas with over 15 years of trusted experience. 
              We fix it right the first time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white font-bold text-lg px-8 h-14 rounded-full shadow-lg shadow-accent/30 hover:scale-105 transition-transform"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Request Service
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm font-semibold text-lg px-8 h-14 rounded-full"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-gray-50">
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg">
              From minor leaks to major installations, our certified team handles it all with precision and care.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ServiceCard key={service.title} {...service} delay={String(idx * 100)} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white relative overflow-hidden">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src={plumberHero} 
                  alt="About Aha Plumbing" 
                  className="w-full h-auto transform hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-gray-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-primary">15+ Years</p>
                    <p className="text-sm text-muted-foreground">Of Quality Service</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose Aha?</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We are a family-owned business built on the pillars of trust, cleanliness, and speed. 
                Unlike others, we treat your home like our own — respecting your time and property.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Licensed & Certified Professionals",
                  "Honest Upfront Pricing",
                  "Clean & Tidy Work Area",
                  "100% Satisfaction Guarantee"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                    <span className="text-lg font-medium text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className="bg-primary text-white hover:bg-primary/90 px-8 py-6 text-lg rounded-xl"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding bg-primary text-white">
        <div className="container-width">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-white">What Our Clients Say</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Llamé por una fuga de agua y llegaron en menos de 30 minutos. Muy profesionales y amables. ¡Recomendados!",
                author: "Laura M.",
                loc: "Surrey"
              },
              {
                text: "Excellent heating service. They fixed my furnace quickly right before the winter storm. Lifesavers!",
                author: "John D.",
                loc: "Delta"
              },
              {
                text: "Honest pricing and great work. They explained everything clearly and didn't try to upsell me.",
                author: "Sarah P.",
                loc: "Langley"
              }
            ].map((t, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(star => (
                    <span key={star} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-lg mb-6 italic text-gray-200">"{t.text}"</p>
                <div>
                  <p className="font-bold text-lg">{t.author}</p>
                  <p className="text-sm text-gray-400">{t.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gray-50">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">Contact Us</h2>
              <p className="text-lg text-muted-foreground mb-10">
                Have a plumbing emergency or need a quote? Reach out to us anytime. 
                We are available 24 hours a day, 7 days a week.
              </p>
              
              <div className="space-y-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full shadow-sm text-accent">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-muted-foreground">6330 134a St, Surrey,<br />BC V3W 1J5, Canada</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full shadow-sm text-accent">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone & WhatsApp</h4>
                    <p className="text-muted-foreground">(604) 780-0790</p>
                    <p className="text-sm text-green-600 font-medium mt-1">Available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full shadow-sm text-accent">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Payment Methods</h4>
                    <div className="flex gap-3 mt-2">
                      <span className="px-3 py-1 bg-white border rounded text-sm font-medium text-gray-600">Visa</span>
                      <span className="px-3 py-1 bg-white border rounded text-sm font-medium text-gray-600">Mastercard</span>
                      <span className="px-3 py-1 bg-white border rounded text-sm font-medium text-gray-600">Interac</span>
                      <span className="px-3 py-1 bg-white border rounded text-sm font-medium text-gray-600">Cash</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden shadow-inner relative group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2609.684439054483!2d-122.8488056!3d49.1215833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d9c7c2b3b3b3%3A0x1234567890abcdef!2s6330%20134a%20St%2C%20Surrey%2C%20BC%20V3W%201J5%2C%20Canada!5e0!3m2!1sen!2sca!4v1625680000000!5m2!1sen!2sca" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  className="grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container-width text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Aha Plumbing & Heating Ltd.</h2>
          <p className="mb-6 max-w-md mx-auto">
            Providing top-quality plumbing and heating solutions to the Surrey community with integrity and speed.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Google Reviews</a>
          </div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Aha Plumbing & Heating Ltd. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

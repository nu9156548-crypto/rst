import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Navigation } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm tracking-wider uppercase">
            Get In Touch
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-4">
            Visit <span className="text-gradient-gold">Maniratna Resort</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're here to make your experience unforgettable
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="glass rounded-2xl p-8">
              <h3 className="font-playfair text-2xl font-bold mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-muted-foreground">
                      C/O Krushi Mandir, Old Cotton Market Road
                      <br />
                      Amravati, Maharashtra - 444601
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-royal-blue-dark flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-muted-foreground">+91 XXX XXX XXXX</p>
                    <p className="text-sm text-muted-foreground">
                      Available 24/7
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-muted-foreground">
                      info@maniratnaresort.com
                    </p>
                  </div>
                </div>
              </div>

              <Button
                className="w-full mt-8 bg-gradient-to-r from-secondary to-accent hover:opacity-90"
                size="lg"
              >
                <Navigation className="mr-2" size={20} />
                Get Directions
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="glass rounded-2xl overflow-hidden shadow-xl h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.5!2d77.75!3d20.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDU1JzQ4LjAiTiA3N8KwNDUnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Maniratna Resort Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

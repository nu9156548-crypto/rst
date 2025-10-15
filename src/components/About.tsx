import { Sparkles, Heart, MapPin } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 text-secondary animate-scale-in">
            <Sparkles size={24} />
            <span className="font-semibold text-sm tracking-wider uppercase">
              About Us
            </span>
            <Sparkles size={24} />
          </div>

          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-8 text-foreground animate-slide-up">
            Experience Luxury in the Heart of{" "}
            <span className="text-gradient-gold">Amravati</span>
          </h2>

          <div className="glass rounded-3xl p-8 md:p-12 shadow-xl animate-fade-in">
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
              Maniratna Hotels and Banquets is a{" "}
              <span className="font-semibold text-secondary">
                one-stop destination
              </span>{" "}
              for weddings, receptions, parties, conferences, and luxury stays
              near Amravati City.
            </p>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Our resort offers{" "}
              <span className="font-semibold text-primary">
                elegant banquet halls
              </span>
              , lush green lawns, and cozy rooms for a memorable experience that
              combines sophistication with warm hospitality.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                  <Heart className="text-white" size={28} />
                </div>
                <h3 className="font-playfair text-xl font-bold">
                  Luxury Events
                </h3>
                <p className="text-sm text-muted-foreground">
                  Perfect venue for weddings & celebrations
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-royal-blue flex items-center justify-center">
                  <Sparkles className="text-white" size={28} />
                </div>
                <h3 className="font-playfair text-xl font-bold">
                  Premium Amenities
                </h3>
                <p className="text-sm text-muted-foreground">
                  World-class facilities & services
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                  <MapPin className="text-white" size={28} />
                </div>
                <h3 className="font-playfair text-xl font-bold">
                  Prime Location
                </h3>
                <p className="text-sm text-muted-foreground">
                  Near Amravati City, easy access
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

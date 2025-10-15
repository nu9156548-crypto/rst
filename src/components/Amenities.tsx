import {
  Waves,
  UtensilsCrossed,
  Dumbbell,
  Presentation,
  Wifi,
  ParkingCircle,
  Wine,
  Shirt,
  Wind,
  Shield,
  Clock,
  Video,
} from "lucide-react";

const Amenities = () => {
  const amenities = [
    {
      icon: Waves,
      title: "Swimming Pool",
      description: "Kids & Common Pool",
    },
    {
      icon: UtensilsCrossed,
      title: "Restaurant",
      description: "Fine Dining Experience",
    },
    {
      icon: Dumbbell,
      title: "Outdoor Sports",
      description: "Badminton, Cricket",
    },
    {
      icon: Presentation,
      title: "Conference Room",
      description: "Business Events",
    },
    {
      icon: Wifi,
      title: "Free Wi-Fi",
      description: "High Speed Internet",
    },
    {
      icon: ParkingCircle,
      title: "Free Parking",
      description: "Ample Space",
    },
    {
      icon: Wine,
      title: "Mini Bar",
      description: "In-Room Service",
    },
    {
      icon: Shirt,
      title: "Amenities",
      description: "Iron Board, Hairdryer",
    },
    {
      icon: Wind,
      title: "Air Conditioning",
      description: "Climate Control",
    },
    {
      icon: Clock,
      title: "24/7 Room Service",
      description: "Always Available",
    },
    {
      icon: Video,
      title: "CCTV Surveillance",
      description: "Complete Security",
    },
    {
      icon: Shield,
      title: "Security Guard",
      description: "24-Hour Protection",
    },
  ];

  return (
    <section id="amenities" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm tracking-wider uppercase">
            Premium Facilities
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-4">
            World-Class <span className="text-gradient-gold">Amenities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience luxury with our comprehensive range of facilities
            designed for your comfort
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4 group-hover:animate-float">
                <amenity.icon className="text-white" size={24} />
              </div>
              <h3 className="font-playfair text-xl font-bold mb-2 group-hover:text-secondary transition-colors">
                {amenity.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;

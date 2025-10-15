import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Bed, Coffee, Wifi, Wind, Tv } from "lucide-react";

const Rooms = () => {
  const rooms = [
    {
      name: "Deluxe Room",
      price: "₹3,990",
      period: "/night",
      description: "City view, 1 King Bed, Breakfast included",
      features: [
        "1 King Bed",
        "City View",
        "Free Breakfast",
        "Free Wi-Fi",
        "Air Conditioning",
        "TV & Entertainment",
      ],
      maxGuests: 2,
    },
    {
      name: "Family Deluxe Room",
      price: "₹4,370",
      period: "/night",
      description: "Spacious luxury for families with all modern amenities",
      features: [
        "2 Queen Beds",
        "Garden View",
        "Free Breakfast",
        "Free Wi-Fi",
        "Air Conditioning",
        "Premium Amenities",
      ],
      maxGuests: 4,
      popular: true,
    },
  ];

  const featureIcons: { [key: string]: any } = {
    "1 King Bed": Bed,
    "2 Queen Beds": Bed,
    "City View": Coffee,
    "Garden View": Coffee,
    "Free Breakfast": Coffee,
    "Free Wi-Fi": Wifi,
    "Air Conditioning": Wind,
    "TV & Entertainment": Tv,
    "Premium Amenities": Coffee,
  };

  return (
    <section id="rooms" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm tracking-wider uppercase">
            Accommodations
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-4">
            Luxury <span className="text-gradient-gold">Rooms</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Elegantly designed rooms with modern amenities for an unforgettable
            stay
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {rooms.map((room, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden glass hover:shadow-2xl transition-all duration-300 ${
                room.popular ? "ring-2 ring-secondary" : ""
              }`}
            >
              {room.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-secondary to-accent text-white px-4 py-1 rounded-full text-sm font-semibold z-10">
                  Popular Choice
                </div>
              )}

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-playfair text-3xl font-bold mb-2">
                      {room.name}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users size={18} />
                      <span className="text-sm">
                        Up to {room.maxGuests} guests
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-playfair text-4xl font-bold text-gradient-gold">
                      {room.price}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {room.period}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">{room.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {room.features.map((feature, idx) => {
                    const Icon = featureIcons[feature] || Coffee;
                    return (
                      <div key={idx} className="flex items-center gap-2">
                        <Icon size={16} className="text-secondary" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    );
                  })}
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-primary to-royal-blue-dark hover:opacity-90 transition-opacity"
                  size="lg"
                >
                  <a href="#contact">Book This Room</a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;

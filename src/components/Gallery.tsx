import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Gallery = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      caption: "Luxurious Pool Area",
    },
    {
      url: "https://images.unsplash.com/photo-1519167758481-83f29da8988d?w=800&q=80",
      caption: "Elegant Banquet Hall",
    },
    {
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      caption: "Premium Rooms",
    },
    {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      caption: "Garden & Outdoor Area",
    },
    {
      url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
      caption: "Restaurant & Dining",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm tracking-wider uppercase">
            Visual Tour
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-4">
            Explore Our <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take a glimpse into the luxury and elegance that awaits you
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2">
                    <div className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                      <img
                        src={image.url}
                        alt={image.caption}
                        className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <p className="text-white font-semibold text-lg p-6">
                          {image.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

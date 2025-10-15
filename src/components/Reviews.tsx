import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const Reviews = () => {
  const reviews = [
    {
      name: "Priya Sharma",
      rating: 4,
      date: "December 2024",
      comment:
        "Amazing venue for our wedding! The banquet hall was beautifully decorated and the staff was very helpful. The pool area is stunning!",
    },
    {
      name: "Rajesh Patel",
      rating: 4,
      date: "November 2024",
      comment:
        "Great resort for a weekend getaway. Clean rooms, good food, and excellent amenities. The outdoor sports facilities are a nice touch.",
    },
    {
      name: "Anita Deshmukh",
      rating: 3,
      date: "October 2024",
      comment:
        "Nice place overall. The location is convenient and the rooms are comfortable. Would recommend for family stays and events.",
    },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={`${
              i < rating
                ? "fill-secondary text-secondary"
                : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-4">
            What Our <span className="text-gradient-gold">Guests Say</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real experiences from our valued guests
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="glass p-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="mb-4">
                {renderStars(review.rating)}
                <p className="text-sm text-muted-foreground mt-2">
                  {review.date}
                </p>
              </div>
              <p className="text-foreground/80 mb-4 italic">
                "{review.comment}"
              </p>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-muted-foreground">Verified Guest</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

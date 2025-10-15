import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-3xl font-bold text-gradient-gold mb-4">
              Maniratna
            </h3>
            <p className="text-white/80 mb-4">
              Experience luxury, elegance, and unforgettable memories at
              Amravati's premier resort destination.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-xl font-bold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="text-white/80 hover:text-secondary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-white/80 hover:text-secondary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="text-white/80 hover:text-secondary transition-colors"
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  href="#rooms"
                  className="text-white/80 hover:text-secondary transition-colors"
                >
                  Rooms
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-white/80 hover:text-secondary transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-playfair text-xl font-bold mb-4">
              Connect With Us
            </h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-white/80">
                <Phone size={18} />
                <span>+91 XXX XXX XXXX</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Mail size={18} />
                <span>info@maniratnaresort.com</span>
              </div>
            </div>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors flex items-center justify-center"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors flex items-center justify-center"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors flex items-center justify-center"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/60">
          <p>© {currentYear} Maniratna Resort | All Rights Reserved</p>
          <p className="text-sm mt-2">
            Designed with luxury and elegance in mind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

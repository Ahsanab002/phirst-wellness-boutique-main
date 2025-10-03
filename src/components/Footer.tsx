import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Youtube } from 'lucide-react';
import logo from '@/assets/a.png';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-primary border-t border-border/50">
      {/* Curved top divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute -top-[1px] left-0 h-16 w-full"
        style={{ fill: 'hsl(var(--background))' }}
      >
        <path d="M0,64 C240,96 480,0 720,16 C960,32 1200,96 1440,64 L1440,0 L0,0 Z" />
      </svg>

      {/* Subtle texture + gradient */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15 mix-blend-overlay"
      >
        <defs>
          <pattern id="dotPattern" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.5" fill="white" />
          </pattern>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopOpacity="0.15" stopColor="white" />
            <stop offset="100%" stopOpacity="0" stopColor="white" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotPattern)" />
        <rect width="100%" height="100%" fill="url(#fade)" />
      </svg>

      {/* Optional soft blob accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-24 h-[22rem] w-[22rem] blur-3xl opacity-30 animate-[spin_60s_linear_infinite]"
        style={{ fill: 'hsl(var(--primary) / 0.6)' }}
        viewBox="0 0 200 200"
      >
        <path d="M45.5,-60.2C57.7,-51.5,64.1,-34.5,68.5,-17.1C72.9,0.3,75.3,18.1,67.2,31.2C59.1,44.2,40.5,52.5,22.5,60.7C4.5,68.8,-12.9,76.7,-28.2,73.3C-43.5,69.9,-56.7,55.3,-62.3,39.1C-68,22.8,-66,4.9,-61.3,-10.1C-56.7,-25.1,-49.4,-37.1,-39.1,-46.9C-28.8,-56.7,-14.4,-64.4,1.5,-66.4C17.5,-68.5,35,-64.8,45.5,-60.2Z" transform="translate(100 100)" />
      </svg>

      <div className="container mx-auto px-4 py-8">
        {/* Logo Top Left */}
        {/* <div className="flex justify-start mb-6">
          <img src={logo} alt="Nutrition pHirst" className="h-64 w-128" />
        </div> */}

        {/* Newsletter Section */}
        <div className="text-center mb-10">
          <h2 className="text-xl font-semibold font-spa-botanica">Stay well with Nutrition pHirst®</h2>
          <p className="text-white mt-2 font-spa-botanica">Subscribe to our newsletter for exclusive offers!</p>
          <form className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-3">
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 border rounded-md w-full sm:w-72 font-spa-botanica"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition font-spa-botanica"
            >
              Subscribe to our newsletter →
            </button>
          </form>
          {/* Social Icons */}
          <div className="flex justify-center space-x-4 mt-6">
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white font-spa-botanica">Quick Links</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                Home
              </Link>
              <Link to="/products" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                Products
              </Link>
              <Link to="/about" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                About Us
              </Link>
              <Link to="/contact" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                Contact
              </Link>
            </nav>
          </div>

          {/* Customer Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white font-spa-botanica">Support</h3>
            <nav className="space-y-2">
              <a href="#" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                FAQ
              </a>
              <a href="#" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                Shipping Info
              </a>
              <a href="#" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                Returns
              </a>
              <a href="#" className="block text-white hover:text-primary transition-colors font-spa-botanica">
                Track Order
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white font-spa-botanica">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-white">
                <Mail className="h-8 w-4 text-2xl" />
                <span className="font-spa-botanica">support@nutritionphirst.com</span>
              </div>
              <div className="flex items-center space-x-3 text-white">
                <Phone className="h-8 w-4 text-2xl" />
                <span className="font-spa-botanica">1-800-WELLNESS</span>
              </div>
              <div className="flex items-center space-x-3 text-white">
                <MapPin className="h-8 w-4 text-2xl" />
                <span className="font-spa-botanica">123 Health St, Wellness City</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-white text-center max-w-4xl mx-auto font-spa-botanica mt-10 mb-6">
          These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease. Please consult your healthcare provider if you are taking any medications or have medical conditions.
        </p>

        {/* Bottom Section */}
        <div className="border-t border-border/50 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm font-spa-botanica">
            © 2024 Nutrition pHirst. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-white hover:text-primary text-sm transition-colors font-spa-botanica">
              Terms & Conditions
            </a>
            <a href="#" className="text-white hover:text-primary text-sm transition-colors font-spa-botanica">
              Privacy Policy
            </a>
            <a href="#" className="text-white hover:text-primary text-sm transition-colors font-spa-botanica">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

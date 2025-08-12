import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white border-t">
      <div className="container mx-auto max-w-7xl py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Business Information */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-800 rounded-lg flex items-center justify-center">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="currentColor" 
                  className="w-7 h-7 text-white"
                >
                  <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">HOJII DALDALAA</h3>
                <p className="text-sm text-gray-300">GURGURTAA MANAA</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Professional real estate services in Addis Ababa and Shaggar. 
              We help you find your dream home with expert guidance and personalized service.
            </p>
            <Badge variant="outline" className="border-red-600 text-red-400">
              BULCHAA DASSAALEE
            </Badge>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-red-400">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-gray-300 hover:text-white transition-colors">
                  Admin Panel
                </Link>
              </li>
              <li>
                <a href="#properties" className="text-gray-300 hover:text-white transition-colors">
                  Properties
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-red-400">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-400" />
                <span className="text-gray-300">0919537500</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-400" />
                <span className="text-gray-300">0909106486</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-400" />
                <span className="text-gray-300 text-sm">
                  Teessoon: Magaalaa Finfinnee fi<br />
                  Magaalaa Shaggar hunda
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 HOJII DALDALAA GURGURTAA MANAA. All rights reserved. 
            Professional real estate services in Ethiopia.
          </p>
        </div>
      </div>
    </footer>
  );
};

import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
                R
              </div>
              <span className="font-bold text-2xl tracking-tight text-slate-900">
                Rentify
              </span>
            </a>
            <p className="text-slate-500 leading-relaxed mb-6">
              A modern real estate rental platform connecting property owners with reliable tenants through a seamless, secure process.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Home</a></li>
              <li><a href="#properties" className="text-slate-500 hover:text-primary-600 transition-colors">Properties</a></li>
              <li><a href="#features" className="text-slate-500 hover:text-primary-600 transition-colors">Features</a></li>
              <li><a href="#about" className="text-slate-500 hover:text-primary-600 transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-slate-500 hover:text-primary-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">For Tenants</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">For Landlords</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Property Management</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">List your property</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-slate-500">123 Innovation Drive, Tech District, San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0" />
                <span className="text-slate-500">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0" />
                <span className="text-slate-500">hello@rentify.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Rentify. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

const footerLinks = {
  personal: {
    title: 'Personal Banking',
    links: [
      { name: 'Accounts', href: '#' },
      { name: 'Credit Cards', href: '#' },
      { name: 'Debit Cards', href: '#' },
      { name: 'Loans', href: '#' },
      { name: 'Digital Banking', href: '#' },
      { name: 'Remittance', href: '#' },
    ],
  },
  business: {
    title: 'Business Banking',
    links: [
      { name: 'SME Banking', href: '#' },
      { name: 'Corporate Banking', href: '#' },
      { name: 'Trade Finance', href: '#' },
      { name: 'Islamic Banking', href: '#' },
      { name: 'Cash Management', href: '#' },
      { name: 'Agri Banking', href: '#' },
    ],
  },
  support: {
    title: 'Support',
    links: [
      { name: 'Contact Us', href: '#' },
      { name: 'FAQs', href: '#' },
      { name: 'Complaints', href: '#' },
      { name: 'Branch Locator', href: '#' },
      { name: 'ATM Locator', href: '#' },
      { name: 'Downloads', href: '#' },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-hbl-text-dark text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-white/60">Subscribe to our newsletter for the latest offers and updates</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-hbl-green focus:ring-hbl-green"
              />
              <Button 
                type="submit"
                className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-6 transition-all duration-300 hover:shadow-lg group"
              >
                {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-hbl-green rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">HBL</span>
              </div>
              <div>
                <span className="text-xl font-bold">Habib Bank Limited</span>
                <p className="text-white/60 text-sm">Pakistan's Leading Bank</p>
              </div>
            </div>

            <p className="text-white/60 mb-6 max-w-sm leading-relaxed">
              HBL is Pakistan's largest bank, serving over 37 million customers 
              with a network of 1,750+ branches and 2,300+ ATMs across the country 
              and 15 countries worldwide.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-white/60">
                <MapPin className="w-5 h-5 text-hbl-green" />
                <span className="text-sm">HBL Tower, 24-Jail Road, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Phone className="w-5 h-5 text-hbl-green" />
                <span className="text-sm">111-111-425 (HBL)</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Mail className="w-5 h-5 text-hbl-green" />
                <span className="text-sm">contact@hbl.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-hbl-green transition-all duration-300 hover:scale-110 hover:rotate-3"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-hbl-green transition-colors duration-300 flex items-center gap-1 group text-sm"
                    >
                      <ChevronRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Habib Bank Limited. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-hbl-green transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-hbl-green transition-colors">
                Terms of Use
              </a>
              <a href="#" className="text-white/60 hover:text-hbl-green transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="text-white/60 hover:text-hbl-green transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

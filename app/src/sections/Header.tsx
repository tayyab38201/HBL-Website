import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown, Search, Globe, User, Briefcase, LogOut, FileText, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { name: 'Personal', href: '#personal', hasDropdown: true },
  { name: 'Business', href: '#business', hasDropdown: true },
  { name: 'Islamic', href: '#islamic', hasDropdown: true },
  { name: 'Prestige', href: '#prestige', hasDropdown: false },
  { name: 'About Us', href: '#about', hasDropdown: true },
];

const languages = [
  { code: 'en', label: 'English', native: 'English', dir: 'ltr' },
  { code: 'ur', label: 'Urdu', native: 'اردو', dir: 'rtl' },
  { code: 'ar', label: 'Arabic', native: 'العربية', dir: 'rtl' },
  { code: 'pt', label: 'Portuguese', native: 'Português', dir: 'ltr' },
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const isHomePage = location.pathname === '/';
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (isHomePage) {
        setIsScrolled(currentScrollY > 50);
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsScrolled(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isHomePage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleLangSelect = (lang: typeof languages[0]) => {
    setSelectedLang(lang);
    setIsLangOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}
        style={{ height: isScrolled ? '64px' : '80px' }}
      >
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-full">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-hbl-green rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-lg">HBL</span>
              </div>
              <span className="font-semibold text-lg hidden sm:block text-hbl-text-dark">Habib Bank</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {isHomePage ? (
                navItems.map((item) => (
                  <div key={item.name} className="relative"
                    onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-hbl-text-dark hover:text-hbl-green hover:bg-hbl-light-green transition-all duration-300"
                    >
                      {item.name}
                      {item.hasDropdown && (
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                      )}
                    </button>
                    {item.hasDropdown && activeDropdown === item.name && (
                      <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-hbl-border overflow-hidden animate-scale-in origin-top">
                        <div className="py-2">
                          <a href="#" className="block px-4 py-2 text-sm text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green transition-colors">{item.name} Overview</a>
                          <a href="#" className="block px-4 py-2 text-sm text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green transition-colors">Products & Services</a>
                          <a href="#" className="block px-4 py-2 text-sm text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green transition-colors">Apply Online</a>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <Link to="/" className="px-4 py-2 rounded-lg text-sm font-medium text-hbl-text-dark hover:text-hbl-green hover:bg-hbl-light-green transition-all duration-300">
                  Home
                </Link>
              )}
              <Link
                to="/jobs"
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname.startsWith('/jobs') || location.pathname.startsWith('/admin')
                    ? 'text-hbl-green bg-hbl-light-green'
                    : 'text-hbl-text-dark hover:text-hbl-green hover:bg-hbl-light-green'
                }`}
              >
                <Briefcase className="w-4 h-4" /> Careers
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <Search className="w-5 h-5 text-hbl-text-dark" />
              </button>

              {/* Language Selector — Globe button */}
              <div className="relative hidden sm:block" ref={langRef}>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1 px-2.5 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  title="Select Language"
                >
                  <Globe className="w-5 h-5 text-hbl-text-dark" />
                  <span className="text-xs font-bold text-hbl-text-dark uppercase">{selectedLang.code}</span>
                  <ChevronDown className={`w-3 h-3 text-hbl-text-gray transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Language Dropdown */}
                {isLangOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-hbl-border overflow-hidden z-50 animate-scale-in origin-top-right">
                    <div className="py-1">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => handleLangSelect(lang)}
                          className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                            selectedLang.code === lang.code
                              ? 'bg-hbl-light-green text-hbl-green font-semibold'
                              : 'text-hbl-text-dark hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{lang.label}</span>
                            <span className="text-xs text-hbl-text-gray">{lang.native}</span>
                          </div>
                          {selectedLang.code === lang.code && <Check className="w-4 h-4 text-hbl-green flex-shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-8 h-8 bg-hbl-green rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-hbl-text-dark">{user?.name}</span>
                    <ChevronDown className="w-4 h-4 text-hbl-text-gray" />
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-xl border border-hbl-border overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    <div className="py-2">
                      {isAdmin && (
                        <Link to="/admin" className="flex items-center gap-3 px-4 py-2 text-sm text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green transition-colors">
                          <Briefcase className="w-4 h-4" /> Admin Dashboard
                        </Link>
                      )}
                      {!isAdmin && (
                        <Link to="/my-applications" className="flex items-center gap-3 px-4 py-2 text-sm text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green transition-colors">
                          <FileText className="w-4 h-4" /> My Applications
                        </Link>
                      )}
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login">
                    <Button variant="outline" className="hidden sm:flex border-hbl-green text-hbl-green hover:bg-hbl-light-green font-semibold px-4 py-2 rounded-lg">Login</Button>
                  </Link>
                  <Link to="/register">
                    <Button className="hidden sm:flex bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-4 py-2 rounded-lg">Register</Button>
                  </Link>
                </div>
              )}

              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                {isMobileMenuOpen ? <X className="w-6 h-6 text-hbl-text-dark" /> : <Menu className="w-6 h-6 text-hbl-text-dark" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        <div className={`absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
          <nav className="p-4">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center px-4 py-3 text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green rounded-lg transition-all duration-300">
              <span className="font-medium">Home</span>
            </Link>
            <Link to="/jobs" onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center px-4 py-3 text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green rounded-lg transition-all duration-300">
              <Briefcase className="w-5 h-5 mr-2" />
              <span className="font-medium">Careers</span>
            </Link>

            {/* Mobile Language Selector */}
            <div className="px-2 py-3 mt-1 border-t border-hbl-border">
              <p className="text-xs text-hbl-text-gray mb-2 font-semibold uppercase tracking-wide flex items-center gap-1 px-2">
                <Globe className="w-3.5 h-3.5" /> Language
              </p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLangSelect(lang)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedLang.code === lang.code
                        ? 'bg-hbl-light-green text-hbl-green font-semibold'
                        : 'bg-gray-50 text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green'
                    }`}
                  >
                    <span>{lang.label}</span>
                    {selectedLang.code === lang.code && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </div>

            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center px-4 py-3 text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green rounded-lg transition-all duration-300">
                    <span className="font-medium">Admin Dashboard</span>
                  </Link>
                )}
                {!isAdmin && (
                  <Link to="/my-applications" onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center px-4 py-3 text-hbl-text-dark hover:bg-hbl-light-green hover:text-hbl-green rounded-lg transition-all duration-300">
                    <span className="font-medium">My Applications</span>
                  </Link>
                )}
                <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="w-full flex items-center px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300">
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <div className="mt-4 pt-4 border-t border-hbl-border space-y-2">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center justify-center px-4 py-3 text-hbl-green border border-hbl-green rounded-lg">Login</Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center justify-center px-4 py-3 bg-hbl-green text-white rounded-lg">Register</Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
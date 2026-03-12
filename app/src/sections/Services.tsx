import { useEffect, useRef, useState } from 'react';
import { 
  Calculator, 
  Shield, 
  Gift, 
  Home, 
  Users, 
  MapPin,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: Calculator,
    title: 'IBAN Converter',
    description: 'Generate your IBAN number instantly for international transactions.',
    href: '#',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Shield,
    title: 'Bancassurance',
    description: 'Secure your future with our comprehensive insurance plans.',
    href: '#',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Gift,
    title: 'Self-Service Channels',
    description: 'Get a chance to win prizes worth Rs.50,000.',
    href: '#',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Home,
    title: 'HBL Roshan Apna Ghar',
    description: 'Finance the house of your dreams with easy home loans.',
    href: '#',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    icon: Users,
    title: 'HBL Nisa',
    description: 'An exclusive account designed for Pakistani women.',
    href: '#',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    icon: MapPin,
    title: 'Branch Locator',
    description: 'Find your nearest HBL branch or ATM across Pakistan.',
    href: '#',
    color: 'bg-teal-50 text-teal-600',
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="business"
      className="relative py-24 lg:py-32 overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className={`inline-block px-4 py-1.5 bg-hbl-light-green text-hbl-green text-sm font-semibold rounded-full uppercase tracking-wide mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Services
          </span>
          <h2 
            className={`text-4xl sm:text-5xl font-bold text-hbl-text-dark mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            More For <span className="text-gradient">You</span>
          </h2>
          <p 
            className={`text-lg text-hbl-text-gray max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Discover a wide range of services designed to make your banking experience seamless
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <a
                key={service.title}
                href={service.href}
                className={`group relative bg-white rounded-2xl p-8 border border-hbl-border/50 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                } ${isHovered ? 'shadow-2xl -translate-y-3 border-hbl-green/30' : 'shadow-sm'}`}
                style={{ 
                  transitionDelay: `${200 + index * 100}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Icon */}
                <div 
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${
                    service.color
                  } ${isHovered ? 'scale-110 rotate-3' : ''}`}
                  style={{
                    transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
                  }}
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-hbl-text-dark mb-3 group-hover:text-hbl-green transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-hbl-text-gray leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <div className="flex items-center text-hbl-green font-semibold text-sm">
                  <span>Learn More</span>
                  <ArrowRight 
                    className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                      isHovered ? 'translate-x-2' : ''
                    }`} 
                  />
                </div>

                {/* Hover Gradient */}
                <div 
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-hbl-light-green/50 to-transparent transition-opacity duration-500 -z-10 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

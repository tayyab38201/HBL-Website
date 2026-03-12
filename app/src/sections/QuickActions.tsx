import { useEffect, useRef, useState } from 'react';
import { 
  MapPin, 
  Calculator, 
  Send, 
  FileText, 
  Clock,
  ArrowRight
} from 'lucide-react';

const actions = [
  {
    icon: Clock,
    title: 'Account Tracker',
    description: 'Track your application',
    href: '#',
  },
  {
    icon: MapPin,
    title: 'Branch Locator',
    description: 'Find nearest branch',
    href: '#',
  },
  {
    icon: Calculator,
    title: 'IBAN Generator',
    description: 'Get your IBAN',
    href: '#',
  },
  {
    icon: Send,
    title: 'Remittance Tracker',
    description: 'Track transfers',
    href: '#',
  },
  {
    icon: FileText,
    title: 'Schedule of Charges',
    description: 'View our rates',
    href: '#',
  },
];

export default function QuickActions() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-20 -mt-20 px-4 sm:px-6 lg:px-8">
      <div 
        className={`max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-hbl-border/50">
          {actions.map((action, index) => {
            const Icon = action.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <a
                key={action.title}
                href={action.href}
                className={`group relative p-6 transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: `${1500 + index * 80}ms`,
                  backgroundColor: isHovered ? '#E6F7EF' : 'transparent'
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Icon */}
                <div 
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 ${
                    isHovered 
                      ? 'bg-hbl-green scale-110 rotate-3' 
                      : 'bg-hbl-light-green'
                  }`}
                >
                  <Icon 
                    className={`w-6 h-6 transition-colors duration-300 ${
                      isHovered ? 'text-white' : 'text-hbl-green'
                    }`} 
                  />
                </div>
                
                {/* Title */}
                <h3 className="font-semibold text-hbl-text-dark text-sm mb-1 group-hover:text-hbl-green transition-colors">
                  {action.title}
                </h3>
                
                {/* Description */}
                <p className="text-xs text-hbl-text-gray mb-2">
                  {action.description}
                </p>
                
                {/* Arrow */}
                <div 
                  className={`flex items-center text-hbl-green text-xs font-medium transition-all duration-300 ${
                    isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}
                >
                  Learn More
                  <ArrowRight className="w-3 h-3 ml-1" />
                </div>

                {/* Hover Border Effect */}
                <div 
                  className={`absolute inset-0 border-2 border-hbl-green rounded-none transition-opacity duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ 
                    borderRadius: index === 0 ? '24px 0 0 24px' : 
                                  index === actions.length - 1 ? '0 24px 24px 0' : '0'
                  }}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

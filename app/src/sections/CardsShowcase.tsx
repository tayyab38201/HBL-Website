import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const cards = [
  {
    id: 1,
    name: 'HBL Platinum Credit Card',
    type: 'Credit Card',
    image: '/card-platinum.png',
    benefits: ['Airport Lounge Access', 'Travel Insurance', 'Reward Points'],
    color: 'from-gray-600 to-gray-800',
  },
  {
    id: 2,
    name: 'HBL Gold Credit Card',
    type: 'Credit Card',
    image: '/card-gold.png',
    benefits: ['Cashback Offers', 'Dining Discounts', 'EMI Options'],
    color: 'from-yellow-600 to-yellow-700',
  },
  {
    id: 3,
    name: 'HBL Green Debit Card',
    type: 'Debit Card',
    image: '/card-green.png',
    benefits: ['Contactless Payments', 'Online Shopping', 'ATM Access'],
    color: 'from-green-600 to-green-700',
  },
  {
    id: 4,
    name: 'HBL World Debit Card',
    type: 'Debit Card',
    image: '/card-world.png',
    benefits: ['Global Acceptance', 'Premium Support', 'Zero Liability'],
    color: 'from-blue-600 to-blue-800',
  },
];

export default function CardsShowcase() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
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

  const goToSlide = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const nextSlide = () => {
    goToSlide((activeIndex + 1) % cards.length);
  };

  const prevSlide = () => {
    goToSlide((activeIndex - 1 + cards.length) % cards.length);
  };

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff = ((diff + cards.length + Math.floor(cards.length / 2)) % cards.length) - Math.floor(cards.length / 2);
    
    const isActive = index === activeIndex;
    const isAdjacent = Math.abs(normalizedDiff) === 1;
    
    let translateX = normalizedDiff * 280;
    let translateZ = isActive ? 0 : isAdjacent ? -100 : -200;
    let rotateY = normalizedDiff * -25;
    let scale = isActive ? 1 : isAdjacent ? 0.85 : 0.7;
    let opacity = isActive ? 1 : isAdjacent ? 0.7 : 0.4;
    let zIndex = isActive ? 10 : isAdjacent ? 5 : 1;

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex,
      transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    };
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white to-hbl-light-green/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className={`inline-block px-4 py-1.5 bg-hbl-light-green text-hbl-green text-sm font-semibold rounded-full uppercase tracking-wide mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            HBL Cards
          </span>
          <h2 
            className={`text-4xl sm:text-5xl font-bold text-hbl-text-dark mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Endless <span className="text-gradient">Possibilities</span>
          </h2>
          <p 
            className={`text-lg text-hbl-text-gray max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Choose the perfect card for your lifestyle and unlock exclusive benefits
          </p>
        </div>

        {/* 3D Card Carousel */}
        <div 
          className={`relative h-[500px] flex items-center justify-center perspective-[1500px] transition-all duration-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          {/* Cards Container */}
          <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            {cards.map((card, index) => (
              <div
                key={card.id}
                className="absolute cursor-pointer"
                style={getCardStyle(index)}
                onClick={() => goToSlide(index)}
              >
                <div className="relative w-80">
                  {/* Card Image */}
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-auto rounded-2xl shadow-2xl"
                  />
                  
                  {/* Card Info (visible on active) */}
                  {index === activeIndex && (
                    <div 
                      className="absolute -bottom-24 left-0 right-0 text-center animate-fade-in"
                    >
                      <h3 className="text-xl font-bold text-hbl-text-dark mb-2">{card.name}</h3>
                      <p className="text-sm text-hbl-text-gray mb-3">{card.type}</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {card.benefits.map((benefit) => (
                          <span 
                            key={benefit}
                            className="px-3 py-1 bg-hbl-light-green text-hbl-green text-xs font-medium rounded-full"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-hbl-green hover:text-white transition-all duration-300 z-20 group"
            disabled={isAnimating}
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-hbl-green hover:text-white transition-all duration-300 z-20 group"
            disabled={isAnimating}
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex 
                  ? 'bg-hbl-green w-8' 
                  : 'bg-hbl-border hover:bg-hbl-green/50'
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div 
          className={`text-center mt-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <Button 
            size="lg"
            variant="outline"
            className="border-2 border-hbl-green text-hbl-green hover:bg-hbl-green hover:text-white font-semibold px-8 py-6 rounded-xl text-lg transition-all duration-300 group"
          >
            Explore All Cards
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}

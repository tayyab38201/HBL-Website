import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Smartphone, QrCode, CreditCard, ArrowRight, Apple, Play } from 'lucide-react';

const features = [
  { icon: Smartphone, text: '24/7 Account Access' },
  { icon: QrCode, text: 'Instant Fund Transfers' },
  { icon: CreditCard, text: 'Bill Payments & QR Scan' },
  { icon: Check, text: 'Exclusive Card Discounts' },
];

const appStores = [
  { icon: Apple, name: 'App Store' },
  { icon: Play, name: 'Google Play' },
];

export default function DigitalBanking() {
  const [isVisible, setIsVisible] = useState(false);
  const [imageTilt, setImageTilt] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

  // 3D tilt effect for image
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateY = ((e.clientX - centerX) / rect.width) * 10;
    const rotateX = ((centerY - e.clientY) / rect.height) * 10;
    
    setImageTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setImageTilt({ x: 0, y: 0 });
  };

  return (
    <section 
      ref={sectionRef}
      id="personal"
      className="relative py-24 lg:py-32 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-hbl-light-green/30 to-white" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div 
            ref={imageRef}
            className={`relative flex justify-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
            style={{ 
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transform: `perspective(1000px) rotateX(${imageTilt.x}deg) rotateY(${imageTilt.y}deg)`
            }}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative w-full max-w-md">
                <img
                  src="/digital-banking-man.jpg"
                  alt="Digital Banking with HBL Mobile"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                
                {/* Floating App Icons */}
                <div 
                  className={`absolute -top-4 -right-4 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center transition-all duration-700 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{ 
                    transitionDelay: '800ms',
                    animation: 'float 5s ease-in-out infinite'
                  }}
                >
                  <Smartphone className="w-8 h-8 text-hbl-green" />
                </div>
                
                <div 
                  className={`absolute top-1/2 -left-6 w-14 h-14 bg-hbl-green rounded-xl shadow-lg flex items-center justify-center transition-all duration-700 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{ 
                    transitionDelay: '900ms',
                    animation: 'float 6s ease-in-out infinite 1s'
                  }}
                >
                  <QrCode className="w-7 h-7 text-white" />
                </div>
                
                <div 
                  className={`absolute -bottom-4 right-8 w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center transition-all duration-700 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{ 
                    transitionDelay: '1000ms',
                    animation: 'float 7s ease-in-out infinite 0.5s'
                  }}
                >
                  <CreditCard className="w-7 h-7 text-hbl-green" />
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 bg-hbl-green/10 rounded-full blur-3xl" />
              <div className="absolute -z-10 -top-8 -right-8 w-48 h-48 bg-hbl-gold/10 rounded-full blur-3xl" />
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            {/* Section Label */}
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <span className="inline-block px-4 py-1.5 bg-hbl-light-green text-hbl-green text-sm font-semibold rounded-full uppercase tracking-wide">
                Digital Banking
              </span>
            </div>

            {/* Headline */}
            <h2 
              className={`text-4xl sm:text-5xl font-bold text-hbl-text-dark leading-tight transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Banking at Your{' '}
              <span className="text-gradient">Fingertips</span>
            </h2>

            {/* Description */}
            <p 
              className={`text-lg text-hbl-text-gray leading-relaxed max-w-lg transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Experience the future of banking with HBL Mobile and Konnect. 
              Manage your finances, transfer funds, pay bills, and access 
              exclusive deals - all from your smartphone.
            </p>

            {/* Features List */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={feature.text}
                  className={`flex items-center gap-4 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${300 + index * 80}ms` }}
                >
                  <div 
                    className={`w-8 h-8 rounded-full bg-hbl-green flex items-center justify-center transition-all duration-500 ${
                      isVisible ? 'scale-100' : 'scale-0'
                    }`}
                    style={{ 
                      transitionDelay: `${400 + index * 80}ms`,
                      transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
                    }}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-hbl-text-dark font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <Button 
                size="lg"
                className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-8 py-6 rounded-xl text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
              >
                Download HBL Mobile
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            {/* App Store Links */}
            <div 
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              {appStores.map((store, index) => {
                const Icon = store.icon;
                return (
                  <a
                    key={store.name}
                    href="#"
                    className="flex items-center gap-3 px-5 py-3 bg-hbl-text-dark rounded-xl hover:bg-hbl-green transition-colors duration-300 group"
                    style={{ animationDelay: `${850 + index * 50}ms` }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                    <div>
                      <p className="text-[10px] text-white/70 uppercase">Download on</p>
                      <p className="text-sm font-semibold text-white">{store.name}</p>
                    </div>
                  </a>
                );
              })}
              <a
                href="#"
                className="flex items-center gap-3 px-5 py-3 bg-hbl-text-dark rounded-xl hover:bg-hbl-green transition-colors duration-300"
              >
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm-1 5v4H7v2h4v4h2v-4h4v-2h-4V7h-2z"/>
                </svg>
                <div>
                  <p className="text-[10px] text-white/70 uppercase">Explore it on</p>
                  <p className="text-sm font-semibold text-white">Huawei Gallery</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

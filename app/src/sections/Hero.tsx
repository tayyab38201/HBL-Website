import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Shield, TrendingUp } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Mouse tracking for 3D tilt effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;
      
      const rect = imageRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const rotateY = ((e.clientX - centerX) / rect.width) * 8;
      const rotateX = ((centerY - e.clientY) / rect.height) * 8;
      
      imageRef.current.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    };

    const handleMouseLeave = () => {
      if (imageRef.current) {
        imageRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    heroRef.current?.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-mesh-gradient"
    >
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating circles */}
        <div 
          className={`absolute top-20 left-[10%] w-20 h-20 rounded-full bg-hbl-green/10 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transitionDelay: '1.2s', animation: 'float 8s ease-in-out infinite' }}
        />
        <div 
          className={`absolute top-40 right-[15%] w-32 h-32 rounded-full bg-hbl-gold/10 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transitionDelay: '1.4s', animation: 'float 10s ease-in-out infinite 1s' }}
        />
        <div 
          className={`absolute bottom-40 left-[5%] w-16 h-16 rounded-full bg-hbl-green/15 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transitionDelay: '1.6s', animation: 'float 7s ease-in-out infinite 0.5s' }}
        />
        
        {/* Geometric shapes */}
        <div 
          className={`absolute top-[30%] right-[8%] w-24 h-24 rounded-2xl bg-hbl-light-green rotate-12 transition-all duration-1000 ${
            isLoaded ? 'opacity-60 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transitionDelay: '1.3s', animation: 'float 12s ease-in-out infinite' }}
        />
        <div 
          className={`absolute bottom-[20%] right-[25%] w-12 h-12 rounded-lg bg-hbl-green/20 -rotate-12 transition-all duration-1000 ${
            isLoaded ? 'opacity-80 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transitionDelay: '1.5s', animation: 'float 9s ease-in-out infinite 2s' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-4 py-2 bg-hbl-light-green rounded-full transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <Shield className="w-4 h-4 text-hbl-green" />
              <span className="text-sm font-medium text-hbl-green">Pakistan's Most Trusted Bank</span>
            </div>

            {/* Headline */}
            <h1 className="space-y-2">
              {['Banking', 'Beyond', 'Boundaries'].map((word, index) => (
                <span
                  key={word}
                  className={`block text-5xl sm:text-6xl lg:text-7xl font-bold text-hbl-text-dark transition-all duration-700 ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ 
                    transitionDelay: `${0.3 + index * 0.08}s`,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Subheadline */}
            <p 
              className={`text-lg sm:text-xl text-hbl-text-gray max-w-lg leading-relaxed transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-x-0 blur-0' : 'opacity-0 -translate-x-10 blur-sm'
              }`}
              style={{ transitionDelay: '0.6s' }}
            >
              Experience seamless financial solutions tailored for your dreams. 
              Pakistan's most trusted banking partner since 1947.
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.8s' }}
            >
              <Button 
                size="lg"
                className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-8 py-6 rounded-xl text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
              >
                Open Account
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-hbl-green text-hbl-green hover:bg-hbl-light-green font-semibold px-8 py-6 rounded-xl text-lg transition-all duration-300 hover:-translate-y-1"
              >
                Explore Services
              </Button>
            </div>

            {/* Trust Stats */}
            <div 
              className={`flex items-center gap-6 pt-4 transition-all duration-700 ${
                isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transitionDelay: '1.1s', transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-hbl-light-green rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-hbl-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-hbl-text-dark">37M+</p>
                  <p className="text-sm text-hbl-text-gray">Happy Customers</p>
                </div>
              </div>
              <div className="h-12 w-px bg-hbl-border" />
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-hbl-light-green rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-hbl-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-hbl-text-dark">#1</p>
                  <p className="text-sm text-hbl-text-gray">Bank in Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div 
            className={`relative flex justify-center lg:justify-end transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-24'
            }`}
            style={{ transitionDelay: '0.4s', transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <div 
              ref={imageRef}
              className="relative transition-transform duration-100 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Image */}
              <div className="relative w-full max-w-lg">
                <img
                  src="/hero-woman.jpg"
                  alt="Happy customer using HBL banking services"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                
                {/* Floating Card Element */}
                <div 
                  className={`absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 transition-all duration-700 ${
                    isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{ 
                    transitionDelay: '1.4s',
                    transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                    animation: 'float 6s ease-in-out infinite 0.5s'
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hbl-green rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-hbl-text-dark">Secure Banking</p>
                      <p className="text-xs text-hbl-text-gray">256-bit Encryption</p>
                    </div>
                  </div>
                </div>

                {/* Floating Stats Element */}
                <div 
                  className={`absolute -top-4 -right-4 bg-hbl-green rounded-2xl shadow-xl p-4 transition-all duration-700 ${
                    isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{ 
                    transitionDelay: '1.6s',
                    transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                    animation: 'float 5s ease-in-out infinite'
                  }}
                >
                  <div className="text-white">
                    <p className="text-2xl font-bold">4.9</p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator as CalcIcon, Car, CreditCard, User, ArrowRight } from 'lucide-react';

interface CalculatorData {
  amount: number;
  months: number;
  rate: number;
  processingFee: number;
}

const calculatorTypes = {
  creditCard: {
    icon: CreditCard,
    title: 'Credit Card Installments',
    minAmount: 10000,
    maxAmount: 500000,
    defaultAmount: 50000,
    minMonths: 3,
    maxMonths: 36,
    defaultMonths: 12,
    rate: 24,
    processingFee: 700,
  },
  carLoan: {
    icon: Car,
    title: 'Car Loan',
    minAmount: 200000,
    maxAmount: 5000000,
    defaultAmount: 1000000,
    minMonths: 12,
    maxMonths: 84,
    defaultMonths: 48,
    rate: 18,
    processingFee: 5000,
  },
  personalLoan: {
    icon: User,
    title: 'Personal Loan',
    minAmount: 50000,
    maxAmount: 2000000,
    defaultAmount: 300000,
    minMonths: 6,
    maxMonths: 60,
    defaultMonths: 24,
    rate: 35.99,
    processingFee: 2000,
  },
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function calculateInstallment(amount: number, months: number, rate: number): number {
  const monthlyRate = rate / 100 / 12;
  const installment = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                      (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(installment);
}

export default function FinancialCalculator() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('creditCard');
  const [calculators, setCalculators] = useState<Record<string, CalculatorData>>({
    creditCard: {
      amount: calculatorTypes.creditCard.defaultAmount,
      months: calculatorTypes.creditCard.defaultMonths,
      rate: calculatorTypes.creditCard.rate,
      processingFee: calculatorTypes.creditCard.processingFee,
    },
    carLoan: {
      amount: calculatorTypes.carLoan.defaultAmount,
      months: calculatorTypes.carLoan.defaultMonths,
      rate: calculatorTypes.carLoan.rate,
      processingFee: calculatorTypes.carLoan.processingFee,
    },
    personalLoan: {
      amount: calculatorTypes.personalLoan.defaultAmount,
      months: calculatorTypes.personalLoan.defaultMonths,
      rate: calculatorTypes.personalLoan.rate,
      processingFee: calculatorTypes.personalLoan.processingFee,
    },
  });
  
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

  const handleAmountChange = (value: number[]) => {
    setCalculators(prev => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], amount: value[0] }
    }));
  };

  const handleMonthsChange = (value: number[]) => {
    setCalculators(prev => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], months: value[0] }
    }));
  };

  const currentCalculator = calculators[activeTab];
  const monthlyInstallment = calculateInstallment(
    currentCalculator.amount,
    currentCalculator.months,
    currentCalculator.rate
  );

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-hbl-bg-light to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span 
            className={`inline-block px-4 py-1.5 bg-hbl-light-green text-hbl-green text-sm font-semibold rounded-full uppercase tracking-wide mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Plan Your Finances
          </span>
          <h2 
            className={`text-4xl sm:text-5xl font-bold text-hbl-text-dark mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Let's Plan Your Finances{' '}
            <span className="text-gradient">The Right Way</span>
          </h2>
        </div>

        {/* Calculator */}
        <div 
          className={`grid lg:grid-cols-2 gap-8 lg:gap-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <Tabs 
            value={activeTab} 
            onValueChange={setActiveTab}
            className="bg-white rounded-3xl shadow-xl p-6 lg:p-8"
          >
            <TabsList className="grid grid-cols-3 gap-2 mb-8 bg-hbl-bg-light p-1 rounded-xl">
              {Object.entries(calculatorTypes).map(([key, type]) => {
                const Icon = type.icon;
                return (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 data-[state=active]:bg-hbl-green data-[state=active]:text-white data-[state=inactive]:text-hbl-text-gray hover:data-[state=inactive]:bg-white"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{type.title}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {Object.entries(calculatorTypes).map(([key, type]) => (
              <TabsContent key={key} value={key} className="space-y-8">
                {/* Amount Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-hbl-text-gray">
                      {key === 'creditCard' ? 'Transaction Amount' : 'Loan Amount'}
                    </label>
                    <span className="text-2xl font-bold text-hbl-green">
                      {formatCurrency(calculators[key].amount)}
                    </span>
                  </div>
                  <Slider
                    value={[calculators[key].amount]}
                    onValueChange={handleAmountChange}
                    min={type.minAmount}
                    max={type.maxAmount}
                    step={key === 'carLoan' ? 50000 : 5000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-hbl-text-gray">
                    <span>{formatCurrency(type.minAmount)}</span>
                    <span>{formatCurrency(type.maxAmount)}</span>
                  </div>
                </div>

                {/* Months Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-hbl-text-gray">
                      Repayment Period
                    </label>
                    <span className="text-2xl font-bold text-hbl-green">
                      {calculators[key].months} Months
                    </span>
                  </div>
                  <Slider
                    value={[calculators[key].months]}
                    onValueChange={handleMonthsChange}
                    min={type.minMonths}
                    max={type.maxMonths}
                    step={key === 'carLoan' ? 6 : 3}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-hbl-text-gray">
                    <span>{type.minMonths} Months</span>
                    <span>{type.maxMonths} Months</span>
                  </div>
                </div>

                {/* Result */}
                <div className="bg-hbl-light-green rounded-2xl p-6">
                  <p className="text-sm text-hbl-text-gray mb-2">Your Monthly Installment</p>
                  <p className="text-4xl font-bold text-hbl-green mb-4">
                    {formatCurrency(monthlyInstallment)}
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-hbl-text-gray">Processing Fee</p>
                      <p className="font-semibold text-hbl-text-dark">
                        {formatCurrency(type.processingFee)}
                      </p>
                    </div>
                    <div>
                      <p className="text-hbl-text-gray">Markup Rate</p>
                      <p className="font-semibold text-hbl-text-dark">{type.rate}%</p>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold py-6 rounded-xl text-lg transition-all duration-300 hover:shadow-lg group"
                >
                  Apply Now
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>

                <p className="text-xs text-hbl-text-gray text-center">
                  *Terms & Conditions Apply
                </p>
              </TabsContent>
            ))}
          </Tabs>

          {/* Info Card */}
          <div 
            className={`bg-gradient-green rounded-3xl p-8 lg:p-12 text-white flex flex-col justify-center transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <CalcIcon className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-4">
              Calculate Your Monthly Payments
            </h3>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Use our easy-to-use calculator to estimate your monthly installments 
              for credit cards, car loans, and personal loans. Plan your finances 
              better with HBL.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">Flexible Payment Options</p>
                  <p className="text-sm text-white/70">Choose tenure that suits you</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <CalcIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">Competitive Rates</p>
                  <p className="text-sm text-white/70">Best rates in the market</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

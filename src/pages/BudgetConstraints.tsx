import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Calculator, DollarSign, Heart, Shield, Crown, TrendingUp, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import BookingSystem from '@/components/BookingSystem';
import { atiqaBronzeJourney } from '../content/HardcodedStories';

const BudgetConstraints: React.FC = () => {
  const [showPaymentPlans, setShowPaymentPlans] = useState(false);
  const [showROICalculator, setShowROICalculator] = useState(false);
  const [showBudgetSuccess, setShowBudgetSuccess] = useState(false);
  const [budgetRange, setBudgetRange] = useState('');
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [selectedPaymentPlan, setSelectedPaymentPlan] = useState('6-months');

  // Scroll detection for progressive value demonstration
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      
      if (scrollPercent > 25 && !showPaymentPlans) {
        setShowPaymentPlans(true);
      }
      if (scrollPercent > 50 && !showROICalculator) {
        setShowROICalculator(true);
      }
      if (scrollPercent > 75 && !showBudgetSuccess) {
        setShowBudgetSuccess(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showPaymentPlans, showROICalculator, showBudgetSuccess]);

  const budgetTiers = [
    {
      name: 'Bronze Dignity',
      price: 70000,
      monthlyFrom: 11667,
      description: 'Beautiful intimate celebrations with full cultural respect',
      features: [
        '300+ professionally edited photos',
        'Complete ceremony coverage',
        'Family portrait session',
        'Cultural tradition focus',
        'Digital gallery access',
        'Same artistic quality'
      ],
      color: 'from-yellow-500 to-yellow-600',
      popular: false
    },
    {
      name: 'Silver Heritage',
      price: 150000,
      monthlyFrom: 25000,
      description: 'Enhanced coverage with extended celebration moments',
      features: [
        '500+ professionally edited photos',
        'Extended ceremony coverage',
        'Multiple family sessions',
        'Cultural consultation included',
        'Premium digital gallery',
        'Engagement shoot included'
      ],
      color: 'from-gray-400 to-gray-500',
      popular: true
    },
    {
      name: 'Gold Premium',
      price: 300000,
      monthlyFrom: 50000,
      description: 'Comprehensive celebration with luxury touches',
      features: [
        '800+ professionally edited photos',
        'Full day coverage',
        'Multiple event coverage',
        'Premium album included',
        'Drone photography',
        'Same-day preview delivery'
      ],
      color: 'from-yellow-400 to-orange-500',
      popular: false
    }
  ];

  const paymentPlans = [
    { id: '3-months', name: '3 Months', multiplier: 1.05 },
    { id: '6-months', name: '6 Months', multiplier: 1.08 },
    { id: '12-months', name: '12 Months', multiplier: 1.12 }
  ];

  const calculateMonthlyPayment = (price: number, planId: string) => {
    const plan = paymentPlans.find(p => p.id === planId);
    if (!plan) return 0;
    const totalWithInterest = price * plan.multiplier;
    const months = parseInt(planId.split('-')[0]);
    return Math.round(totalWithInterest / months);
  };

  const handleBudgetCalculation = () => {
    if (!budgetRange) {
      toast({
        title: "Please select your budget range",
        description: "This helps us recommend the best package for you",
        variant: "destructive",
      });
      return;
    }

    const selectedTier = budgetTiers.find(tier => {
      const budget = parseInt(budgetRange);
      return budget >= tier.price * 0.8 && budget <= tier.price * 1.2;
    }) || budgetTiers[0];

    const monthly = calculateMonthlyPayment(selectedTier.price, selectedPaymentPlan);
    setMonthlyPayment(monthly);

    toast({
      title: "Budget Plan Calculated!",
      description: `${selectedTier.name} package: ₨${monthly.toLocaleString()}/month for ${selectedPaymentPlan.split('-')[0]} months`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Hero Section - Budget Empathy */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Beautiful Weddings Don't Require Breaking the Bank
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Quality photography within your reach. Flexible payment plans, transparent pricing, and beautiful results at every investment level.
            </p>
            <Button 
              onClick={() => document.getElementById('budget-calculator')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105"
            >
              Explore Budget Options
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>

          {/* Atiqa's Budget Success Story */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-xl p-2 inline-block">
                <span className="text-yellow-400 font-semibold px-4 py-2">Budget Success Story</span>
              </div>
              <h2 className="text-4xl font-playfair text-yellow-400 mb-4">
                {atiqaBronzeJourney.title}
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                "We were worried about our ₨70K budget, but Alveena showed us that beautiful photography isn't about spending more - it's about investing wisely in memories that last forever."
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-400">Payment plan made it affordable at ₨11,667/month</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-400">Same quality and cultural respect as premium packages</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-400">300+ beautiful photos that captured every precious moment</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl p-8 border border-yellow-400/30 ornate-border">
                <div className="text-center">
                  <div className="text-6xl font-playfair text-yellow-400 mb-2">₨70K</div>
                  <div className="text-xl text-gray-300 mb-4">Beautiful & Dignified</div>
                  <div className="text-lg text-yellow-400/80">₨11,667/month × 6 months</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Payment Plans Section - Triggered at 25% scroll */}
      {showPaymentPlans && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4 bg-gradient-to-r from-gray-900/50 to-black/50"
          id="payment-plans"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-playfair gold-text-gradient mb-6">
                Flexible Payment Plans
              </h3>
              <p className="text-xl text-gray-300 mb-8">
                Here's exactly how we make quality photography work within your budget
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {budgetTiers.map((tier, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${tier.color} rounded-2xl p-6 text-center relative overflow-hidden ${tier.popular ? 'scale-105 shadow-2xl' : ''}`}
                >
                  {tier.popular && (
                    <div className="absolute top-4 right-4 bg-white text-black px-3 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </div>
                  )}
                  <h4 className="text-2xl font-playfair text-white mb-2">{tier.name}</h4>
                  <div className="text-4xl font-bold text-white mb-2">₨{tier.price.toLocaleString()}</div>
                  <div className="text-white/80 mb-4">From ₨{tier.monthlyFrom.toLocaleString()}/month</div>
                  <p className="text-white/90 mb-6">{tier.description}</p>
                  <div className="space-y-2 text-left">
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                        <span className="text-white/90 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Interactive Budget Calculator - Triggered at 50% scroll */}
      {showROICalculator && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4"
          id="budget-calculator"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-playfair gold-text-gradient mb-6">
                Budget Planning Calculator
              </h3>
              <p className="text-xl text-gray-300 mb-8">
                Find your perfect package and payment plan
              </p>
            </div>

            <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="text-white font-medium mb-3 block">Your Budget Range</label>
                    <select 
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-3"
                    >
                      <option value="">Select your budget</option>
                      <option value="50000">₨50,000 - ₨80,000</option>
                      <option value="100000">₨80,000 - ₨180,000</option>
                      <option value="250000">₨180,000 - ₨350,000</option>
                      <option value="400000">₨350,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-white font-medium mb-3 block">Payment Plan</label>
                    <div className="space-y-2">
                      {paymentPlans.map((plan) => (
                        <label key={plan.id} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentPlan"
                            value={plan.id}
                            checked={selectedPaymentPlan === plan.id}
                            onChange={(e) => setSelectedPaymentPlan(e.target.value)}
                            className="text-yellow-400"
                          />
                          <span className="text-white">{plan.name}</span>
                          <span className="text-gray-400 text-sm">({((plan.multiplier - 1) * 100).toFixed(0)}% total)</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button 
                    onClick={handleBudgetCalculation}
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black py-3 rounded-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    <Calculator className="mr-2 w-5 h-5" />
                    Calculate My Plan
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                    <h4 className="text-xl text-yellow-400 mb-4">Why Photography is an Investment</h4>
                    <div className="space-y-3 text-gray-300">
                      <div className="flex items-center space-x-3">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        <span>Memories appreciate in value over time</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-blue-400" />
                        <span>Shared across generations</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Heart className="w-5 h-5 text-red-400" />
                        <span>Emotional value is priceless</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-purple-400" />
                        <span>One-time investment, lifetime returns</span>
                      </div>
                    </div>
                  </div>

                  {monthlyPayment > 0 && (
                    <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg p-6 border border-green-400/30">
                      <h4 className="text-xl text-green-400 mb-2">Your Personalized Plan</h4>
                      <div className="text-3xl font-bold text-white mb-2">₨{monthlyPayment.toLocaleString()}/month</div>
                      <p className="text-green-200">Affordable monthly payments for your dream wedding photography</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Package Building System */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-playfair gold-text-gradient mb-6">
              Build Your Perfect Package
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Customize your photography experience within your budget
            </p>
          </div>
          <BookingSystem />
        </div>
      </section>

      {/* Budget Success Stories - Triggered at 75% scroll */}
      {showBudgetSuccess && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border-t border-yellow-400/20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-playfair gold-text-gradient mb-6">
                Real Families, Real Budget Success
              </h3>
              <p className="text-xl text-gray-300 mb-8">
                See how families made quality photography work within their budget
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8">
                <div className="mb-6">
                  <div className="text-2xl font-playfair text-yellow-400 mb-2">The Ahmed Family</div>
                  <div className="text-gray-400">Bronze Package • ₨70,000 • 6-month plan</div>
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "We thought we'd have to compromise on quality with our budget, but Alveena proved us wrong. The payment plan made it so manageable, and the photos are absolutely stunning."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="text-yellow-400 font-semibold">₨11,667/month</div>
                  <div className="text-gray-400">•</div>
                  <div className="text-green-400">300+ photos delivered</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8">
                <div className="mb-6">
                  <div className="text-2xl font-playfair text-yellow-400 mb-2">The Khan Family</div>
                  <div className="text-gray-400">Silver Package • ₨150,000 • 12-month plan</div>
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "The 12-month payment plan was perfect for our budget. We got everything we wanted without any financial stress. Alveena's understanding approach made all the difference."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="text-yellow-400 font-semibold">₨14,000/month</div>
                  <div className="text-gray-400">•</div>
                  <div className="text-green-400">500+ photos + engagement shoot</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Final CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-playfair gold-text-gradient mb-6">
            Ready to Plan Your Budget-Friendly Wedding Photography?
          </h3>
          <p className="text-xl text-gray-300 mb-8">
            Free budget consultation • No pressure • Flexible payment plans guaranteed
          </p>
          <div className="space-y-4">
            <a
              href="https://wa.me/923001234567?text=I'm interested in budget-friendly wedding photography with flexible payment plans. Can we discuss my options?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe"
            >
              Get Free Budget Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <p className="text-gray-400 text-sm">
              WhatsApp consultation • Budget planning included • Payment plans available
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BudgetConstraints;


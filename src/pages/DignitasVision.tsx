import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ScrollAwareNavbar from '@/components/ScrollAwareNavbar';
import { TrendingUp, Shield, Users, Database, Code, Target, Award, Briefcase } from 'lucide-react';

const DignitasVision = () => {
  const financialProjections = [
    { year: "Year 1", revenue: "$180K", ebitda: "Negative", margin: "-" },
    { year: "Year 2", revenue: "$450K", ebitda: "Positive", margin: "15%" },
    { year: "Year 3", revenue: "$1.2M", ebitda: "Strong", margin: "28%" },
    { year: "Year 4", revenue: "$2.1M", ebitda: "Robust", margin: "35%" },
    { year: "Year 5", revenue: "$3.5M", ebitda: "Exceptional", margin: "40%" }
  ];

  const strategicImperatives = [
    {
      title: "US Diaspora Market Entry",
      description: "Prioritize affluent Pakistani-American families to validate premium pricing model and establish international credibility.",
      icon: Target
    },
    {
      title: "Referral Technology Development",
      description: "Fast-track custom Odoo multi-level referral module as the technological lynchpin of low-cost client acquisition.",
      icon: Code
    },
    {
      title: "Encounter Event Sponsorship",
      description: "Formalize event sponsorship model to achieve negative Customer Acquisition Cost, transforming marketing into a profit center.",
      icon: Award
    },
    {
      title: "Talent Development Roadmap",
      description: "Establish metric-driven internal talent development to mitigate founder bottleneck and enable scalable quality control.",
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-gray-900 to-black">
      <Helmet>
        <title>Dignitas Vision - Strategic Evolution & 5-Year Roadmap | Alveena's Photography</title>
        <meta name="description" content="Strategic evolution from artisan studio to heritage documentation system. 5-year growth roadmap, Canon partnership, Odoo implementation, PCP certification governance. Target: $3.5M Year 5 revenue, 40% EBITDA." />
        <meta property="og:title" content="Dignitas Vision - Heritage Continuity System" />
        <meta property="og:description" content="Technology-driven luxury heritage system with global ambitions. Complete strategic roadmap and financial projections." />
        <meta property="og:url" content="https://alveenastudio.vercel.app/dignitas-vision" />
        <link rel="canonical" href="https://alveenastudio.vercel.app/dignitas-vision" />
      </Helmet>
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-gray-900/50 to-black"></div>
        
        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-playfair gold-text-gradient mb-6">
              DIGNITAS
            </h1>
            <p className="text-3xl md:text-4xl text-indigo-200 font-light tracking-wide mb-8">
              A Governed Heritage System
            </p>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Strategic evolution from premium artisan studio to globally ambitious, technology-driven luxury heritage continuity system.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-12"
          >
            <div className="text-center">
              <p className="text-5xl font-bold text-yellow-400 mb-2">$3.5M</p>
              <p className="text-gray-400">Year 5 Revenue</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-yellow-400 mb-2">40%</p>
              <p className="text-gray-400">EBITDA Margin</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-yellow-400 mb-2">Yr 2</p>
              <p className="text-gray-400">Profitability</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-indigo-500 to-yellow-600 hover:from-indigo-600 hover:to-yellow-700 text-white px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('paradigm')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore the Vision
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Paradigm Shift Section */}
      <section id="paradigm" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              The Paradigm Shift
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From traditional artisan studio to a philosophically governed, technology-enabled heritage system with global ambitions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-red-950/30 to-gray-900/50 border border-red-500/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-red-400 mb-6">Traditional Model</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  <span>Scalability ceiling tied to founder's personal time</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  <span>Limited to finite local market size</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  <span>Difficult to defend against competitors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  <span>Capital-intensive marketing as cost center</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  <span>Commoditization risk in premium segment</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-green-950/30 to-gray-900/50 border border-green-500/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-green-400 mb-6">Dignitas Model</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Technology-enabled operational scalability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Global market opportunity targeting diaspora</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Defensible competitive moat via Canon</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Negative CAC through event sponsorship</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>New category: experiential legacy creation</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Three Foundational Components
            </h2>
            <p className="text-xl text-gray-300">
              A deeply integrated system where each component structurally reinforces the others.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "The Canon",
                subtitle: "Philosophical Governance",
                description: "Formalized aesthetic and behavioral principles creating a defensible competitive moat. Not just brand guidelines—a living constitution.",
                icon: Shield,
                color: "from-purple-500 to-indigo-600"
              },
              {
                title: "Odoo ERP",
                subtitle: "Technology Backbone",
                description: "Custom-developed referral engine enabling low-cost client propagation and operational scalability beyond founder capacity.",
                icon: Database,
                color: "from-blue-500 to-cyan-600"
              },
              {
                title: "Human Capital",
                subtitle: "Guild System",
                description: "Innovative talent development model systematically mitigating founder bottleneck while maintaining quality control at scale.",
                icon: Users,
                color: "from-green-500 to-emerald-600"
              }
            ].map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8 hover:border-yellow-400/60 transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${pillar.color} rounded-full flex items-center justify-center mb-6 mx-auto`}>
                  <pillar.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-playfair text-yellow-400 mb-2 text-center">{pillar.title}</h3>
                <p className="text-indigo-300 text-sm font-semibold mb-4 text-center uppercase tracking-wide">{pillar.subtitle}</p>
                <p className="text-gray-300 leading-relaxed text-center">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Projections Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Five-Year Financial Model
            </h2>
            <p className="text-xl text-gray-300">
              Clear path to profitability by Year 2 with significant scaling potential.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-yellow-400/30">
                  <th className="text-left py-4 px-6 text-yellow-400 font-playfair text-xl">Period</th>
                  <th className="text-right py-4 px-6 text-yellow-400 font-playfair text-xl">Revenue</th>
                  <th className="text-right py-4 px-6 text-yellow-400 font-playfair text-xl">EBITDA</th>
                  <th className="text-right py-4 px-6 text-yellow-400 font-playfair text-xl">Margin</th>
                </tr>
              </thead>
              <tbody>
                {financialProjections.map((period, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border-b border-gray-700 hover:bg-gray-900/50 transition-colors"
                  >
                    <td className="py-4 px-6 text-gray-300 font-semibold">{period.year}</td>
                    <td className="text-right py-4 px-6 text-white font-bold text-lg">{period.revenue}</td>
                    <td className="text-right py-4 px-6 text-gray-300">{period.ebitda}</td>
                    <td className="text-right py-4 px-6 text-green-400 font-semibold">{period.margin}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 bg-gradient-to-r from-indigo-950/50 to-gray-900/50 border border-indigo-500/30 rounded-xl p-8"
          >
            <div className="flex items-start gap-4">
              <TrendingUp className="h-8 w-8 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-xl font-semibold text-green-400 mb-2">Financial Viability Confirmed</h4>
                <p className="text-gray-300 leading-relaxed">
                  The base case forecasts demonstrate clear path to profitability with EBITDA turning positive in Year 2 and reaching robust 40%+ margins by Year 5, underscoring the model's financial viability and scalability potential.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strategic Imperatives Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Key Strategic Imperatives
            </h2>
            <p className="text-xl text-gray-300">
              Disciplined execution required to realize full potential.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {strategicImperatives.map((imperative, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8 hover:border-yellow-400/60 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-yellow-600 rounded-full flex items-center justify-center">
                      <imperative.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-playfair text-yellow-400 mb-3">{imperative.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{imperative.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-5xl md:text-6xl font-playfair gold-text-gradient mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Partner with Dignitas
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We seek strategic partners and investors who share our vision of building a globally recognized heritage continuity system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="https://wa.me/18323664983?text=I'm%20interested%20in%20partnering%20with%20Dignitas" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-indigo-500 to-yellow-600 hover:from-indigo-600 hover:to-yellow-700 text-white px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <Briefcase className="mr-2 h-6 w-6" />
                Discuss Partnership
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default DignitasVision;

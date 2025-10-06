import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ScrollAwareNavbar from '@/components/ScrollAwareNavbar';
import { Users, Palette, Code, MessageCircle, Clock, DollarSign, TrendingUp, Target, Award } from 'lucide-react';

const JoinDignitas = () => {
  const archetypes = [
    {
      name: "The Artisan",
      subtitle: "Creative Potential",
      description: "Fine Arts, Design, or Media Studies students with strong aesthetic sense and passion for visual storytelling.",
      skills: ["Visual composition", "Aesthetic judgment", "Creative problem-solving", "Attention to detail"],
      icon: Palette,
      color: "from-purple-500 to-pink-600"
    },
    {
      name: "The Architect",
      subtitle: "Technical Potential",
      description: "Business, Computer Science, or Economics students who are natural systems-thinkers with process and logic aptitude.",
      skills: ["Systems thinking", "Data management", "Process optimization", "Analytical reasoning"],
      icon: Code,
      color: "from-blue-500 to-cyan-600"
    },
    {
      name: "The Ambassador",
      subtitle: "Networking Potential",
      description: "Management, Marketing, or Liberal Arts students with exceptional communication skills and relationship-building talent.",
      skills: ["Client communication", "Relationship building", "Emotional intelligence", "Persuasion"],
      icon: MessageCircle,
      color: "from-green-500 to-emerald-600"
    }
  ];

  const responsibilities = [
    {
      title: "Lead & Inquiry Management",
      description: "First point of contact, capturing every client inquiry and referral in Odoo CRM to fuel growth.",
      icon: Users
    },
    {
      title: "Project Administration",
      description: "Create and populate client projects, ensuring rapid execution and delivery velocity.",
      icon: Target
    },
    {
      title: "Scheduling & Capacity",
      description: "Manage creative team schedules, guarding scarcity integrity to ensure highest quality.",
      icon: Clock
    },
    {
      title: "Data & Asset Management",
      description: "Systematically organize project files, enriching the Family Graph and Heritage Vault.",
      icon: Award
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-black">
      <Helmet>
        <title>Join Dignitas - Heritage Management Apprentice | Alveena's Photography</title>
        <meta name="description" content="90-day paid apprenticeship (PKR 35K stipend) with pathway to full-time position. Building a luxury heritage brand from the ground floor. Applications open for January 2026 cohort." />
        <meta property="og:title" content="Join Dignitas - Heritage Management Apprentice" />
        <meta property="og:description" content="Founding team opportunity. Three archetypes: Artisan, Architect, Ambassador. 90-day paid apprenticeship with career pathway." />
        <meta property="og:url" content="https://alveenastudio.vercel.app/join-dignitas" />
        <link rel="canonical" href="https://alveenastudio.vercel.app/join-dignitas" />
      </Helmet>
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-gray-900/50 to-black"></div>
        
        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Users className="h-24 w-24 text-emerald-400 mx-auto mb-8" />
            <h1 className="text-6xl md:text-8xl font-playfair gold-text-gradient mb-6">
              Join the Founding Team
            </h1>
            <p className="text-2xl md:text-3xl text-emerald-200 font-light mb-8">
              Heritage Management Apprentice
            </p>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              A 90-day paid apprenticeship with a direct pathway to a full-time position in our founding Guild. This is not an administrative job—it's your entry into building a global luxury brand from the ground floor.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-8 max-w-2xl mx-auto mb-12"
          >
            <div className="text-center">
              <p className="text-5xl font-bold text-emerald-400 mb-2">90 Days</p>
              <p className="text-gray-400">Paid Apprenticeship</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-emerald-400 mb-2">PKR 35K</p>
              <p className="text-gray-400">Monthly Stipend</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-emerald-500 to-yellow-600 hover:from-emerald-600 hover:to-yellow-700 text-white px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('archetypes')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Opportunities
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-8">
              About Dignitas
            </h2>
            <div className="space-y-6 text-xl text-gray-300 leading-relaxed">
              <p>
                Dignitas is building a <span className="text-emerald-400 font-semibold">governed luxury heritage continuity system</span> that transforms fleeting moments into multi-generational family heirlooms.
              </p>
              <p>
                We combine high-end creative services with powerful technology to create a <span className="text-yellow-400 font-semibold">multi-generational data graph</span> of family narratives.
              </p>
              <p className="text-emerald-300 font-playfair italic text-2xl">
                "We are not offering a service; we are preserving legacies."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Archetypes Section */}
      <section id="archetypes" className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Three Founding Archetypes
            </h2>
            <p className="text-xl text-gray-300">
              Which path resonates with your talents?
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {archetypes.map((archetype, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-emerald-400/30 rounded-2xl p-8 hover:border-emerald-400/60 hover:scale-105 transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${archetype.color} rounded-full flex items-center justify-center mb-6 mx-auto`}>
                  <archetype.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-playfair text-yellow-400 mb-2 text-center">{archetype.name}</h3>
                <p className="text-emerald-300 text-sm font-semibold mb-4 text-center uppercase tracking-wide">{archetype.subtitle}</p>
                <p className="text-gray-400 mb-6 text-center leading-relaxed">{archetype.description}</p>
                
                <div className="space-y-2">
                  {archetype.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center text-gray-300 text-sm">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsibilities Section */}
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
              Your Role & Responsibilities
            </h2>
            <p className="text-xl text-gray-300">
              The nervous system of our entire client lifecycle.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {responsibilities.map((resp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-cyan-600 rounded-full flex items-center justify-center">
                    <resp.icon className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-playfair text-yellow-400 mb-3">{resp.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{resp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compensation Section */}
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
              What We Offer
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-emerald-400/30 rounded-2xl p-8"
            >
              <DollarSign className="h-12 w-12 text-emerald-400 mb-6" />
              <h3 className="text-2xl font-playfair text-yellow-400 mb-4">Competitive Compensation</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>PKR 35,000 monthly stipend</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>PKR 1,000 per 6-hour working day</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>Governed by Punjab Apprenticeship Act 2021</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-emerald-400/30 rounded-2xl p-8"
            >
              <TrendingUp className="h-12 w-12 text-emerald-400 mb-6" />
              <h3 className="text-2xl font-playfair text-yellow-400 mb-4">Career Pathway</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>Intensive one-on-one mentorship</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>90-day structured evaluation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>Direct path to full-time Guild position</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-3 font-bold">•</span>
                  <span>Founding team member status</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Application Process
            </h2>
            <p className="text-xl text-gray-300">
              A journey of alignment to ensure mutual fit.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-emerald-400/30 rounded-2xl p-8"
          >
            <ol className="space-y-6">
              {[
                "Submit application via WhatsApp with CV and brief statement of archetype alignment",
                "Initial screening call to discuss background and motivations",
                "Written assignment: analyze a business process or design a client journey",
                "Final interview with founder to assess cultural fit and potential",
                "Offer extended to successful candidates with 90-day apprenticeship contract"
              ].map((step, index) => (
                <li key={index} className="flex items-start text-gray-300">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-emerald-500 to-cyan-600 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <span className="text-lg">{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-5xl md:text-6xl font-playfair gold-text-gradient mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Begin Your Journey
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Are you the founder-in-waiting we're looking for? Join us at the ground floor of building a global luxury heritage brand.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="https://wa.me/18323664983?text=I'm%20interested%20in%20the%20Heritage%20Management%20Apprentice%20position" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-yellow-600 hover:from-emerald-600 hover:to-yellow-700 text-white px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="mr-2 h-6 w-6" />
                Apply via WhatsApp
              </Button>
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm text-gray-500 mt-8"
          >
            Location: Sialkot, Pakistan (Hybrid) • 90-Day Paid Apprenticeship
          </motion.p>
        </div>
      </section>
      </div>
    </div>
  );
};

export default JoinDignitas;

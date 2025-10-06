import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ScrollAwareNavbar from '@/components/ScrollAwareNavbar';
import { Award, Camera, Film, Palette, CheckCircle, Star, GraduationCap, Briefcase } from 'lucide-react';

const PCPCertification = () => {
  const certificationTiers = [
    {
      name: "PCP Associate",
      subtitle: "Foundation Level",
      description: "Entry-level certification for emerging creative professionals demonstrating core technical competencies.",
      requirements: [
        "2+ years industry experience",
        "Portfolio of 10+ professional projects",
        "Technical proficiency assessment",
        "Basic creative & narrative evaluation",
        "Professional practice interview"
      ],
      icon: GraduationCap,
      color: "from-blue-500 to-cyan-600"
    },
    {
      name: "PCP Professional",
      subtitle: "Advanced Level",
      description: "Mid-career certification for established professionals with proven track record and specialized expertise.",
      requirements: [
        "5+ years industry experience",
        "Portfolio of 25+ professional projects",
        "Advanced technical mastery",
        "Strong creative & narrative acumen",
        "Business operations competency",
        "Client testimonials required"
      ],
      icon: Award,
      color: "from-yellow-500 to-orange-600",
      featured: true
    },
    {
      name: "PCP Master Auteur",
      subtitle: "Expert Level",
      description: "Top-tier certification for industry leaders recognized for exceptional artistic vision and technical innovation.",
      requirements: [
        "10+ years industry experience",
        "Portfolio of 50+ professional projects",
        "Industry recognition & awards",
        "Demonstrated innovation",
        "Mentorship & teaching experience",
        "Published work or exhibitions"
      ],
      icon: Star,
      color: "from-purple-500 to-pink-600"
    }
  ];

  const assessmentDomains = [
    {
      domain: "Technical Proficiency",
      description: "Mastery of camera systems, lighting, audio, editing software, and color grading workflows.",
      weight: "35%",
      icon: Camera
    },
    {
      domain: "Creative & Narrative Acumen",
      description: "Artistic vision, compositional skill, storytelling ability, and ability to capture emotional resonance.",
      weight: "40%",
      icon: Palette
    },
    {
      domain: "Professional Practice",
      description: "Business ethics, client communication, project management, and adherence to industry standards.",
      weight: "25%",
      icon: Briefcase
    }
  ];

  const equivalencyPathways = [
    {
      organization: "Adobe Certified Professional",
      equivalency: "Technical domain credits for Photoshop, Premiere Pro, After Effects certifications",
      logo: "Adobe"
    },
    {
      organization: "Avid Certified Professional",
      equivalency: "Advanced technical credits for Media Composer and Pro Tools mastery",
      logo: "Avid"
    },
    {
      organization: "National College of Arts (NCA)",
      equivalency: "PLAR pathway for Fine Arts and Design graduates with portfolio review",
      logo: "NCA"
    },
    {
      organization: "Beaconhouse National University (BNU)",
      equivalency: "PLAR pathway for Media Studies and Film graduates with experience validation",
      logo: "BNU"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black">
      <Helmet>
        <title>PCP Certification - Pakistan Creative Professional Standard | Alveena's Photography</title>
        <meta name="description" content="Pakistan's first standardized certification for photography, videography, and cinematography professionals. Three-tier certification system. Pre-booking available, launch January 2026." />
        <meta property="og:title" content="PCP Certification - Pakistan Creative Professional Standard" />
        <meta property="og:description" content="Comprehensive multi-tiered certification system for photography and creative professionals in Pakistan. Join the founding cohort." />
        <meta property="og:url" content="https://alveenastudio.vercel.app/pcp-certification" />
        <link rel="canonical" href="https://alveenastudio.vercel.app/pcp-certification" />
      </Helmet>
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-900/50 to-black"></div>
        
        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Award className="h-24 w-24 text-yellow-400 mx-auto mb-8" />
            <h1 className="text-6xl md:text-8xl font-playfair gold-text-gradient mb-6">
              Pakistan Creative Professional Standard
            </h1>
            <p className="text-2xl md:text-3xl text-blue-200 font-light mb-8">
              PCP Certification Framework
            </p>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              A comprehensive, multi-tiered certification system for photography, videography, cinematography, and post-production professionals in Pakistan.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-yellow-600 hover:from-blue-600 hover:to-yellow-700 text-white px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('tiers')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Certification Tiers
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
              The Strategic Imperative
            </h2>
            <div className="space-y-6 text-xl text-gray-300 leading-relaxed">
              <p>
                Pakistan's luxury event sector commands budgets exceeding <span className="text-yellow-400 font-semibold">$1 million</span>, yet lacks a standardized system for validating professional creative skills.
              </p>
              <p>
                This ambiguity hinders talent development, complicates client acquisition, and limits our industry's global competitiveness.
              </p>
              <p className="text-blue-300 font-playfair italic text-2xl">
                "The PCP Standard provides the missing benchmark for excellence."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certification Tiers Section */}
      <section id="tiers" className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Three-Tier Certification Architecture
            </h2>
            <p className="text-xl text-gray-300">
              A clear, progressive career pathway from emerging talent to industry master.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {certificationTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`bg-gradient-to-br from-gray-900/80 to-black/60 border rounded-2xl p-8 hover:scale-105 transition-all duration-300 ${
                  tier.featured ? 'border-yellow-400 shadow-2xl shadow-yellow-400/20' : 'border-blue-400/30 hover:border-blue-400/60'
                }`}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${tier.color} rounded-full flex items-center justify-center mb-6 mx-auto`}>
                  <tier.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-playfair text-yellow-400 mb-2 text-center">{tier.name}</h3>
                <p className="text-blue-300 text-sm font-semibold mb-4 text-center uppercase tracking-wide">{tier.subtitle}</p>
                <p className="text-gray-400 mb-8 text-center italic leading-relaxed">{tier.description}</p>
                
                <ul className="space-y-3">
                  {tier.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start text-gray-300 text-sm">
                      <CheckCircle className="h-5 w-5 text-blue-400 mr-3 flex-shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Domains Section */}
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
              Three-Domain Assessment Model
            </h2>
            <p className="text-xl text-gray-300">
              Holistic evaluation beyond just technical skills.
            </p>
          </motion.div>

          <div className="space-y-8">
            {assessmentDomains.map((domain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-blue-400/30 rounded-2xl p-8 hover:border-blue-400/60 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                      <domain.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-playfair text-yellow-400">{domain.domain}</h3>
                      <span className="text-blue-300 font-bold text-lg">{domain.weight}</span>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">{domain.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equivalency Pathways Section */}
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
              Recognition & Equivalency
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We honor existing credentials and academic achievements through structured equivalency pathways and Prior Learning Assessment and Recognition (PLAR).
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {equivalencyPathways.map((pathway, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-blue-400/30 rounded-2xl p-8 hover:border-blue-400/60 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-playfair text-yellow-400">{pathway.organization}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{pathway.equivalency}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-5xl md:text-6xl font-playfair gold-text-gradient mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Get Certified
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join Pakistan's first standardized creative professional certification program. Pre-booking available now, official launch January 2026.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="https://wa.me/18323664983?text=I'm%20interested%20in%20PCP%20Certification" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-yellow-600 hover:from-blue-600 hover:to-yellow-700 text-white px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <GraduationCap className="mr-2 h-6 w-6" />
                Apply for Certification
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default PCPCertification;

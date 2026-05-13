import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Marquee from './Marquee';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative w-full h-[calc(100vh-128px)] flex flex-col justify-between overflow-hidden">
      {/* Background soft gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,145,0,0.04),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(255,145,0,0.02),transparent_40%)]" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 flex flex-col items-center justify-center text-center px-4"
      >
        {/* Top Tagline */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-6 h-[1px] bg-accent/20" />
          <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-accent font-heading">Test. Detect. Protect.</span>
          <span className="w-6 h-[1px] bg-accent/20" />
        </motion.div>

        {/* Main Heading with Cutout */}
        <div className="relative max-w-[1100px] mb-8">
          <motion.h1 
            variants={itemVariants}
            className="text-[42px] md:text-[80px] lg:text-[105px] font-bold text-primary font-heading leading-[0.95] tracking-[-0.04em] flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6"
          >
            Professional
            <motion.div 
              initial={{ scale: 0, opacity: 0, width: 0 }}
              animate={{ scale: 1, opacity: 1, width: "auto" }}
              transition={{ delay: 0.8, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
              className="inline-block"
            >
              <div className="w-[90px] h-[45px] md:w-[180px] md:h-[90px] lg:w-[240px] lg:h-[120px] bg-secondary rounded-full overflow-hidden relative border-2 border-white shadow-premium mx-1 md:mx-2">
                <img 
                  src="/hero-cutout.png" 
                  alt="NDT Inspection" 
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </motion.div>
            NDT
            <br />
            Inspection & Services
          </motion.h1>
        </div>

        {/* Subheading */}
        <motion.p 
          variants={itemVariants}
          className="max-w-[600px] text-base md:text-lg text-muted/70 font-medium mb-10 leading-relaxed font-sans"
        >
          Delivering accurate, reliable, and safety-focused inspection solutions including <span className="text-primary font-bold">RT, X-Ray, UT, PT, MPT, and PWHT</span> services for industrial projects.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-5"
        >
          <button className="bg-accent text-white px-8 py-4 rounded-full text-[13px] font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-xl shadow-accent/10 hover:scale-105 active:scale-95">
            Book Inspection
          </button>
          <button className="bg-white text-primary border border-primary/5 px-8 py-4 rounded-full text-[13px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-primary hover:text-white transition-all shadow-md hover:scale-105 active:scale-95 group">
            Our Portfolio
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* Experience Marker */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
          className="absolute left-8 bottom-32 hidden xl:flex flex-col items-start gap-2"
        >
          <span className="text-[9px] font-bold uppercase tracking-widest text-accent/30 vertical-text rotate-180">Since</span>
          <div className="w-[1px] h-10 bg-accent/10 my-2" />
          <span className="text-lg font-bold text-primary font-heading opacity-60">2022</span>
        </motion.div>
      </motion.div>

      {/* Client Marquee at the bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <Marquee />
      </motion.div>
    </section>
  );
};

export default Hero;
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Marquee from './Marquee';
import heroImg from '../../assets/home/hero-cutout.png';
import { ContainerTextFlip } from '../ui/container-text-flip';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';

const Hero = () => {
  const sectionRef = useRef(null);
  const taglineRef = useRef(null);
  const headingRef = useRef(null);
  const cutoutRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonsRef = useRef(null);
  const badgeRef = useRef(null);
  const marqueeRef = useRef(null);

  // Calculate years of experience
  const yearsOfExp = new Date().getFullYear() - 2022;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: 'power4.out',
          duration: 1,
        }
      });

      // Staggered entrance — each element fades up one after another
      tl.fromTo(taglineRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
      .fromTo(headingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 },
        '-=0.5'
      )
      .fromTo(cutoutRef.current,
        { scale: 0, opacity: 0, width: 0 },
        { scale: 1, opacity: 1, width: 'auto', duration: 1.2, ease: 'elastic.out(1, 0.75)' },
        '-=0.6'
      )
      .fromTo(paragraphRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(buttonsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(badgeRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.4'
      )
      .fromTo(marqueeRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen flex flex-col overflow-hidden bg-[#FDF9F1]">

      {/* Hero Content — flex centered */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 md:px-10 pt-28 pb-8">

        {/* Tagline pill */}
        <div ref={taglineRef} className="z-10 flex flex-col items-center justify-center opacity-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/50 mb-1">We Help You</span>
          <ContainerTextFlip 
            words={["Test", "Detect", "Protect"]}
            interval={2000}
            className="text-lg md:text-2xl font-bold tracking-widest uppercase bg-transparent shadow-none dark:bg-transparent dark:shadow-none border border-[#1A1A1A]/10 px-8 py-2 rounded-full text-accent"
          />
        </div>

        {/* Main Heading */}
        <div className="relative w-full max-w-[1400px] mt-6 md:mt-8 z-10">
          <h1 
            ref={headingRef}
            className="flex flex-col items-center justify-center font-bold text-[#1A1A1A] font-heading tracking-[-0.04em] opacity-0"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-[48px] md:text-[100px] lg:text-[140px] leading-[0.85]">
              <span>Professional</span>
              <div ref={cutoutRef} className="inline-block opacity-0" style={{ width: 0 }}>
                <div className="w-[90px] h-[40px] md:w-[200px] md:h-[90px] lg:w-[280px] lg:h-[120px] bg-secondary rounded-full overflow-hidden relative shadow-lg mx-1 border-2 border-white/50">
                  <img 
                    src={heroImg} 
                    alt="NDT Inspection" 
                    className="w-full h-full object-cover scale-105"
                  />
                </div>
              </div>
              <span>NDT</span>
            </div>
            <div className="text-[48px] md:text-[100px] lg:text-[140px] leading-[0.85] mt-[-2px] md:mt-[-10px] lg:mt-[-16px]">
              Inspection Services
            </div>
          </h1>
        </div>

        {/* Paragraph */}
        <div ref={paragraphRef} className="mt-12 md:mt-16 z-10 opacity-0">
          <p className="max-w-[600px] text-[14px] md:text-[16px] text-[#1A1A1A]/60 font-medium leading-relaxed font-sans px-2">
            Delivering accurate, reliable, and safety-focused inspection solutions including{' '}
            <span className="text-[#1A1A1A] font-bold">RT, X-Ray, UT, PT, MPT, and PWHT</span> services for industrial projects.
          </p>
        </div>

        {/* CTA Buttons */}
        <div 
          ref={buttonsRef}
          className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-5 z-10 w-full sm:w-auto px-6 mt-12 md:mt-16 opacity-0"
        >
          <div className="w-full sm:w-auto">
            <PrimaryButton>Book Inspection</PrimaryButton>
          </div>
          <div className="w-full sm:w-auto">
            <SecondaryButton>Our Portfolio</SecondaryButton>
          </div>
        </div>

      </div>

      {/* Experience Badge */}
      <div 
        ref={badgeRef}
        className="
          flex items-center gap-4 self-center mb-6
          lg:absolute lg:right-10 lg:bottom-32 lg:mb-0
          bg-white/80 backdrop-blur-md rounded-full border border-black/5 shadow-lg
          p-3 px-8
          z-20 hover:scale-105 transition-transform duration-300 cursor-default
          opacity-0
        "
      >
        <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-accent text-white flex items-center justify-center font-heading font-bold text-lg md:text-xl shrink-0 shadow-[inset_0_2px_8px_rgba(0,0,0,0.2)]">
          {yearsOfExp}+
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/45 leading-tight">Trusted Since 2022</span>
          <span className="text-[12px] md:text-[13px] font-bold text-[#1A1A1A] leading-tight">Years of Excellence</span>
        </div>
      </div>

      {/* Marquee bottom bar */}
      <div ref={marqueeRef} className="w-full relative z-20 shrink-0 opacity-0 mb-10">
        <Marquee />
      </div>
    </section>
  );
};

export default Hero;
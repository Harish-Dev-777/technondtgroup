import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Import all client logos
import bAndR from '../../assets/clients/b-and-r.png';
import bharatPetroleum from '../../assets/clients/bharat-petroleum.png';
import cetex from '../../assets/clients/cetex.png';
import cpcl from '../../assets/clients/cpcl.png';
import gsh from '../../assets/clients/gsh.png';
import hp from '../../assets/clients/hp.png';
import indianOil from '../../assets/clients/indian-oil.png';
import kothari from '../../assets/clients/kothari.png';
import madarasFertilizers from '../../assets/clients/madaras-fertilizers.png';
import manali from '../../assets/clients/manali.png';
import ntpc from '../../assets/clients/ntpc.png';
import ongc from '../../assets/clients/ongc.png';
import reliance from '../../assets/clients/reliance.png';
import tp from '../../assets/clients/tp.png';

const clients = [
  { name: 'CPCL', logo: cpcl },
  { name: 'ONGC', logo: ongc },
  { name: 'HPCL', logo: hp },
  { name: 'Indian Oil', logo: indianOil },
  { name: 'BPCL', logo: bharatPetroleum },
  { name: 'Reliance', logo: reliance },
  { name: 'NTPC', logo: ntpc },
  { name: 'Kothari', logo: kothari },
  { name: 'Manali', logo: manali },
  { name: 'TP', logo: tp },
  { name: 'Cetex', logo: cetex },
  { name: 'Madras Fertilizers', logo: madarasFertilizers },
  { name: 'Bridge & Roof', logo: bAndR },
  { name: 'GSH', logo: gsh },
];

const Marquee = () => {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Get the width of a single set of logos
    const singleSetWidth = track.scrollWidth / 2;

    const tween = gsap.to(track, {
      x: -singleSetWidth,
      duration: 40,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % singleSetWidth)
      }
    });

    return () => tween.kill();
  }, []);

  // Double the logos for seamless loop
  const allLogos = [...clients, ...clients];

  return (
    <div className="w-full py-6 md:py-8 border-t border-[#1A1A1A]/10 bg-transparent overflow-hidden">
      <div
        ref={trackRef}
        className="flex items-center gap-10 md:gap-16 whitespace-nowrap will-change-transform"
      >
        {allLogos.map((client, i) => (
          <div
            key={i}
            className="flex items-center justify-center shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 hover:scale-110 cursor-default"
          >
            <img
              src={client.logo}
              alt={client.name}
              className="h-10 md:h-14 w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

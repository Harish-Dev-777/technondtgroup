import React from 'react';
import { motion } from 'framer-motion';

const clients = [
  "M/S CHENNAI PETROLEUM CORPORATION LTD",
  "M/S OIL AND NATURAL GAS CORPORATION LTD",
  "M/S HINDUSTAN PETROLEUM CORPORATION LTD",
  "M/S INDIAN OIL CORPORATION LTD",
  "M/S TAMILNADU PETROPRODUCTS —LTD",
  "M/S KOTHARI PETROCHEMICALS LTD",
  "M/S MANALI PETROCHEMICALS LTD",
  "M/S BHARATH PETROLEUM CORPORATION LTD",
  "M/S NATIONAL THERMAL POWER CORPORATION LTD",
  "M/S RELIANCE INDUSTRIES LTD",
  "M/S MADRAS FERTILIZES LTD",
  "M/S CETEX PETRO CHEMICALS",
  "M/S L&T LARSEN AND TURBO LTD",
  "BRIDGE AND ROOF IND CO LTD"
];

const Marquee = () => {
  return (
    <div className="w-full py-10 border-y border-primary/5 bg-white/30 backdrop-blur-sm overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1035] }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex items-center gap-16 pr-16"
        >
          {clients.concat(clients).map((client, i) => (
            <span 
              key={i} 
              className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary/40 hover:text-accent transition-colors duration-300"
            >
              {client}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Marquee;

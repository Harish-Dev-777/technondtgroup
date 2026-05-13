import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Headphones, 
  Mail, 
  MessageCircle, 
  Phone, 
  X,
  ChevronRight
} from 'lucide-react';
import navLinks from "../constants/navLinks";
import companyInfo from "../data/Companyinfo";
import Logo from "../assets/logo.png";
import Container from "../components/ui/Container";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const supportRef = useRef(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setSupportOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close support dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (supportRef.current && !supportRef.current.contains(e.target)) {
        setSupportOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Contact info formatting
  const primaryPhone = companyInfo.phones[0];
  const primaryEmail = companyInfo.emails[0];
  const whatsappNumber = primaryPhone.replace(/\s/g, '');

  const supportOptions = [
    { 
      name: 'Email Us', 
      detail: primaryEmail,
      icon: <Mail size={18} />, 
      link: `mailto:${primaryEmail}`,
      color: '#c8553d'
    },
    { 
      name: 'WhatsApp', 
      detail: primaryPhone,
      icon: <MessageCircle size={18} />, 
      link: `https://wa.me/91${whatsappNumber}`,
      color: '#25D366'
    },
    { 
      name: 'Call Now', 
      detail: primaryPhone,
      icon: <Phone size={18} />, 
      link: `tel:+91${whatsappNumber}`,
      color: '#3b82f6'
    },
  ];

  // --- Animation Variants ---
  const mobileMenuVariants = {
    hidden: { x: '100%' },
    visible: { 
      x: 0,
      transition: { 
        type: 'spring', 
        damping: 25, 
        stiffness: 120,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    },
    exit: { 
      x: '100%',
      transition: { 
        type: 'spring', 
        damping: 25, 
        stiffness: 120,
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 50 }
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: { 
      opacity: 1, y: 0, scale: 1,
      transition: { type: 'spring', damping: 20, stiffness: 150 }
    },
    exit: { 
      opacity: 0, y: 10, scale: 0.95,
      transition: { duration: 0.2 }
    }
  };

  return (
    <>
      <header
        className={`fixed top-4 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <Container 
          className={`transition-all duration-500 rounded-[2rem] flex items-center justify-between relative px-8 ${
            scrolled 
              ? 'bg-white/40 backdrop-blur-2xl border border-white/20 shadow-premium py-2' 
              : 'bg-transparent py-4'
          }`}
        >
          
          {/* Logo (Left) */}
          <Link to="/" className="relative z-[101] flex items-center gap-2 group">
            <div className="relative overflow-hidden">
               <img 
                src={Logo} 
                alt="Logo" 
                className="h-12 md:h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-110" 
              />
            </div>
          </Link>

          {/* Navigation Links (Middle - Desktop) */}
          <nav className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2 gap-10">
            {navLinks.map((link, i) => {
              const isActive = location.pathname === link.link;
              return (
                <Link 
                  key={i} 
                  to={link.link}
                  className={`relative text-[13px] font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:text-accent font-heading ${
                    isActive ? 'text-accent' : 'text-primary/70'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 w-full h-[2px] bg-accent rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions (Right) */}
          <div className="flex items-center gap-4 relative z-[101]">
            
            {/* Customer Support */}
            <div className="relative" ref={supportRef}>
              <button
                onClick={() => setSupportOpen(!supportOpen)}
                className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 ${
                  supportOpen 
                    ? 'bg-accent border-accent text-white rotate-[360deg]' 
                    : 'bg-transparent border-primary/10 text-primary hover:border-accent hover:text-accent'
                }`}
              >
                {supportOpen ? <X size={20} /> : <Headphones size={20} />}
              </button>

              <AnimatePresence>
                {supportOpen && (
                  <motion.div 
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute right-0 mt-6 w-80 bg-white/80 backdrop-blur-2xl rounded-[32px] shadow-premium border border-white/40 p-1 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-px bg-accent/30" />
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent font-heading">Support Hub</h4>
                      </div>
                      
                      <p className="text-lg font-bold text-primary mb-6 font-heading leading-tight">
                        We're here to help <br/>
                        <span className="text-muted/60 font-medium">every step of the way.</span>
                      </p>

                      <div className="space-y-2">
                        {supportOptions.map((opt, i) => (
                          <a 
                            key={i} 
                            href={opt.link}
                            target={opt.name === 'WhatsApp' ? '_blank' : undefined}
                            rel={opt.name === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                            className="flex items-center justify-between p-4 rounded-[24px] transition-all duration-500 bg-white/40 border border-transparent hover:border-white hover:bg-white hover:shadow-xl group"
                          >
                            <div className="flex items-center gap-4">
                              <span 
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-sm"
                                style={{ background: `${opt.color}15`, color: opt.color }}
                              >
                                {opt.icon}
                              </span>
                              <div>
                                <p className="text-[15px] font-bold text-primary font-heading">{opt.name}</p>
                                <p className="text-[11px] font-medium text-muted/70">{opt.detail}</p>
                              </div>
                            </div>
                            <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:text-white text-muted/30">
                              <ChevronRight size={16} />
                            </div>
                          </a>
                        ))}
                      </div>

                      <div className="mt-6 pt-6 border-t border-primary/5">
                        <p className="text-[10px] text-center font-medium text-muted/50 tracking-wider uppercase">
                          Typically responds in <span className="text-accent/60 font-bold">5 mins</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger (Mobile) */}
            <button 
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-12 h-12 rounded-full border-2 border-primary/10 flex items-center justify-center overflow-hidden transition-all duration-500 hover:border-primary group"
              style={{ background: mobileOpen ? '#1a1a1a' : 'transparent' }}
            >
              <div className="flex flex-col gap-1.5 items-end">
                <motion.span 
                  animate={mobileOpen ? { rotate: 45, y: 8, width: '22px', backgroundColor: '#fff' } : { rotate: 0, y: 0, width: '20px', backgroundColor: '#1a1a1a' }}
                  className="h-[2px] rounded-full transition-all duration-300"
                />
                <motion.span 
                  animate={mobileOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0, width: '14px', backgroundColor: '#1a1a1a' }}
                  className="h-[2px] rounded-full transition-all duration-300"
                />
                <motion.span 
                  animate={mobileOpen ? { rotate: -45, y: -8, width: '22px', backgroundColor: '#fff' } : { rotate: 0, y: 0, width: '18px', backgroundColor: '#1a1a1a' }}
                  className="h-[2px] rounded-full transition-all duration-300"
                />
              </div>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[99] lg:hidden bg-secondary flex flex-col items-center justify-center text-center"
          >
            <div className="space-y-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-accent">Menu</p>
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.link;
                  return (
                    <motion.div key={i} variants={navItemVariants}>
                      <Link 
                        to={link.link}
                        className={`text-5xl md:text-6xl font-black transition-all duration-300 ${
                          isActive ? 'text-accent' : 'text-primary'
                        }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
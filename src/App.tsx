/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ReactNode, CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Rocket, User } from 'lucide-react';

// --- Safe Image Component (Bypasses CORS & Hotlinking) ---
const SafeImage = ({ src, fallbackSrc, alt, className, style }: { src: string, fallbackSrc: string, alt: string, className?: string, style?: CSSProperties }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!hasError) {
          console.warn(`Image failed to load: ${src}. Falling back to: ${fallbackSrc}`);
          setImgSrc(fallbackSrc);
          setHasError(true);
        }
      }}
    />
  );
};

// --- Cursor Trail Component ---
const CursorTrail = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; type: string }[]>([]);
  const lastPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const particleTypes = ['🌾', '🍃', '✨', '🌼', '🦋'];

  useEffect(() => {
    let particleId = 0;
    let timeoutId: NodeJS.Timeout;
    
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const distance = Math.hypot(clientX - lastPos.current.x, clientY - lastPos.current.y);
      
      if (distance > 40) {
        lastPos.current = { x: clientX, y: clientY };
        const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        const newParticle = { id: particleId++, x: clientX, y: clientY, type };
        
        setParticles((prev) => [...prev.slice(-10), newParticle]);
        
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
        }, 1000);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 1, scale: 0.5, y: 0, rotate: Math.random() * 90 - 45 }}
            animate={{ opacity: 0, scale: 1.2, y: 20, rotate: Math.random() * 180 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute text-xl drop-shadow-md"
            style={{ left: particle.x - 12, top: particle.y - 12 }}
          >
            {particle.type}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- Highly Optimized & Snappy Liquid Glass Button ---
const GlassButton = ({ onClick, icon, text, delay }: { onClick: () => void, icon: ReactNode, text: string, delay: number }) => (
  <motion.button
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    whileHover={{ scale: 1.03, y: -2, transition: { type: "spring", stiffness: 500, damping: 25 } }}
    whileTap={{ scale: 0.97, transition: { type: "spring", stiffness: 500, damping: 25 } }}
    onClick={onClick}
    className="group relative flex w-full items-center justify-center gap-4 overflow-hidden rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-lg font-medium text-white shadow-[0_4px_16px_rgba(0,0,0,0.2)] backdrop-blur-md transition-colors duration-150 hover:border-white/40 hover:bg-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
  >
    <div className="absolute inset-0 -z-10 w-[200%] -translate-x-[150%] skew-x-[-45deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-300 ease-out group-hover:translate-x-[50%]" />
    <span className="text-amber-200 drop-shadow-md transition-transform duration-150 group-hover:scale-110 group-hover:rotate-6">{icon}</span>
    <span className="tracking-widest drop-shadow-md">{text}</span>
  </motion.button>
);

// --- Bio Modal Component ---
const BioModal = ({ onClose }: { onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
    className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-8"
  >
    <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={onClose} />
    
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/30 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl md:flex-row"
    >
      <button 
        onClick={onClose}
        className="absolute right-4 top-4 z-50 rounded-full bg-black/40 p-2 text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/60 hover:text-slate-900"
      >
        <X size={24} />
      </button>

      {/* Part 1: Image (Grand Blue Anime Banner) */}
      <div className="relative h-64 w-full shrink-0 md:h-auto md:w-2/5">
        <SafeImage 
          src="https://s4.anilist.co/file/anilistcdn/media/anime/banner/100922-ZJkH1E2D4g3O.jpg"
          fallbackSrc="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=2073&auto=format&fit=crop"
          alt="Grand Blue Anime"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/70 to-transparent" />
      </div>

      {/* Content Container with Unique Scroll */}
      <div className="flex flex-1 flex-col overflow-y-auto p-8 md:p-12 justify-start bg-gradient-to-br from-white/5 to-white/10 custom-scrollbar mask-fade">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10 shrink-0 border-b border-white/20 pb-6"
        >
          <h1 className="bg-gradient-to-r from-amber-200 via-white to-emerald-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent drop-shadow-sm md:text-5xl">
            MafLow - Dox Cherez Maltego.
          </h1>
        </motion.div>

        <div className="space-y-8 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
          >
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-amber-400 to-emerald-400 opacity-70" />
            <p className="text-sm font-light leading-[2.2] tracking-wide text-white/90 text-justify">
              Пока другие строят личные бренды и учат успешному успеху, я профессионально деградирую в самых странных уголках интернета. Мой браузер видел такое, от чего у алгоритмов Google случается нервный тик.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
          >
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-emerald-400 to-sky-400 opacity-70" />
            <p className="text-sm font-light leading-[2.2] tracking-wide text-white/90 text-justify">
              Если вам всегда было интересно, чем занимается человек, которому абсолютно нечем заняться в сети — этот тред для вас. Задавайте любые вопросы: от моих самых сомнительных находок до причин, по которым я до сих пор не удалил все свои аккаунты. Обещаю предельную искренность.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

// --- Telegram Modal Component ---
const TelegramModal = ({ onClose }: { onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
    className="fixed inset-0 z-40 flex items-center justify-center p-4"
  >
    <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={onClose} />
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex w-full max-w-md flex-col items-center overflow-hidden rounded-3xl border border-white/30 bg-white/10 p-10 text-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl"
    >
      <button 
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-black/40 p-2 text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/60 hover:text-slate-900"
      >
        <X size={20} />
      </button>
      
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-inner"
      >
        <Send size={40} className="text-amber-200 drop-shadow-md" />
      </motion.div>
      
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mb-2 text-3xl font-bold text-white drop-shadow-md"
      >
        Связь со мной
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="mb-8 text-sm font-light tracking-wide text-white/90 drop-shadow-sm"
      >
        Присоединяйтесь к моему Telegram для связи и странных находок.
      </motion.p>
      
      <motion.a 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        href="https://t.me/TheLongLivedKing" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/30 bg-white/20 px-8 py-4 font-medium text-white shadow-lg backdrop-blur-md transition-all duration-150 hover:scale-105 hover:bg-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
      >
        <span className="relative z-10 text-xl tracking-wide">@TheLongLivedKing</span>
        <div className="absolute inset-0 -z-0 bg-gradient-to-r from-amber-400/20 to-emerald-400/20 opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
      </motion.a>
    </motion.div>
  </motion.div>
);

// --- Main App Component ---
export default function App() {
  const [activeModal, setActiveModal] = useState<'bio' | 'telegram' | null>(null);

  const openNasa = () => {
    window.open('https://apod.nasa.gov/apod/astropix.html', '_blank');
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans text-slate-800 selection:bg-amber-300 selection:text-slate-900">
      
      {/* Background Image (Vinland Saga Animation - Proxy + Fallback) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-900">
        <SafeImage 
          src="https://media1.tenor.com/m/8Q0N6W1X_KAAAAAd/vinland-saga-thorfinn.gif"
          fallbackSrc="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2064&auto=format&fit=crop"
          alt="Vinland Saga Background"
          className="h-full w-full object-cover transition-transform duration-[30s] ease-linear hover:scale-110"
          style={{ filter: 'saturate(1.1) contrast(1.05)' }}
        />
      </div>
      
      {/* Warm Nature Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-amber-900/40 via-emerald-900/30 to-sky-900/40 mix-blend-overlay" />
      <div className="absolute inset-0 z-0 bg-black/30 backdrop-blur-[2px]" />

      <CursorTrail />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        
        {/* Kohei Avatar (Proxy + Fallback) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="group relative mb-10"
        >
          <div className="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 opacity-40 blur-md transition duration-500 group-hover:opacity-100 group-hover:duration-200" />
          <SafeImage
            src="https://s4.anilist.co/file/anilistcdn/character/large/b121132-8xHqR4gZ9z8E.png"
            fallbackSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=200&auto=format&fit=crop"
            alt="Kohei Imamura"
            className="relative h-36 w-36 rounded-full border-2 border-white/50 object-cover shadow-2xl bg-white/10"
          />
        </motion.div>

        {/* Vertical Buttons */}
        <div className="flex w-full max-w-sm flex-col gap-4">
          <GlassButton 
            onClick={() => setActiveModal('bio')} 
            icon={<User size={22} />} 
            text="Мое Био" 
            delay={0.1}
          />
          <GlassButton 
            onClick={() => setActiveModal('telegram')} 
            icon={<Send size={22} />} 
            text="Телеграм" 
            delay={0.2}
          />
          <GlassButton 
            onClick={openNasa} 
            icon={<Rocket size={22} />} 
            text="Случайная статья NASA" 
            delay={0.3}
          />
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal === 'bio' && <BioModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'telegram' && <TelegramModal onClose={() => setActiveModal(null)} />}
      </AnimatePresence>
    </div>
  );
}

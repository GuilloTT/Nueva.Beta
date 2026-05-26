import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  List,
  MapPin,
  Clock,
  Calendar,
  HelpCircle,
  Award,
  Sparkles,
  Send,
  Printer,
  Flame,
  Snowflake,
  Mountain,
  Ship,
  Phone,
  Mail,
  Instagram,
  Menu,
  X,
  Map,
  BadgePercent,
  CheckCircle,
  FileText,
  BookOpen
} from 'lucide-react';

import { EXCURSIONS } from './data';
import { Excursion } from './types';
import SnowParticles from './components/SnowParticles';
import InteractiveMap from './components/InteractiveMap';
import QuizSection from './components/QuizSection';
import Recommender from './components/Recommender';
import PrintView from './components/PrintView';
import SummaLogo from './components/SummaLogo';

// Total PPT Slide setup mapping
interface Slide {
  id: string;
  title: string;
  subtitle?: string;
  type: 'portada' | 'mapa' | 'indice' | 'excursion' | 'adicionales' | 'nocturnas' | 'recomendador' | 'quiz' | 'cierre';
  excursionId?: string;
}

const SLIDES: Slide[] = [
  { id: 'portada', title: 'Portada de Presentación', type: 'portada' },
  { id: 'mapa', title: 'Mapa Interactivo Hotelero', type: 'mapa' },
  { id: 'indice', title: 'Índice de Excursiones', type: 'indice' },
  { id: 'circuito-chico', title: 'Circuito Chico', type: 'excursion', excursionId: 'circuito-chico' },
  { id: 'cerro-catedral', title: 'Cerro Catedral', type: 'excursion', excursionId: 'cerro-catedral' },
  { id: 'cerro-tronador', title: 'Cerro Tronador', type: 'excursion', excursionId: 'cerro-tronador' },
  { id: 'isla-victoria', title: 'Isla Victoria & Bosque de Arrayanes', type: 'excursion', excursionId: 'isla-victoria' },
  { id: 'ruta-7-lagos', title: 'Ruta de los 7 Lagos', type: 'excursion', excursionId: 'ruta-7-lagos' },
  { id: 'villa-la-angostura', title: 'Villa La Angostura', type: 'excursion', excursionId: 'villa-la-angostura' },
  { id: 'el-bolson', title: 'El Bolsón y Lago Puelo', type: 'excursion', excursionId: 'el-bolson' },
  { id: 'piedras-blancas', title: 'Piedras Blancas', type: 'excursion', excursionId: 'piedras-blancas' },
  { id: 'bautismo-esqui', title: 'Bautismo de Esquí', type: 'excursion', excursionId: 'bautismo-esqui' },
  { id: 'cabalgata-la-fragua', title: 'Cabalgata La Fragua', type: 'excursion', excursionId: 'cabalgata-la-fragua' },
  { id: 'adicionales', title: 'Travesías e Invierno Adicional', type: 'adicionales' },
  { id: 'nocturnas', title: 'Experiencias Nocturnas VIP', type: 'nocturnas' },
  { id: 'recomendador', title: 'Recomendador de Excursiones', type: 'recomendador' },
  { id: 'quiz', title: 'Quiz Evaluativo y Certificación', type: 'quiz' },
  { id: 'cierre', title: 'Oficina y Contacto Comercial', type: 'cierre' }
];

// Inner excursion dataset for Slide 14: "Travesías Adicionales"
interface AdicionalExcursion {
  id: string;
  title: string;
  schedule: string;
  image: string;
  description: string;
  details: string[];
}

const ADICIONALES_EXCURSIONS: AdicionalExcursion[] = [
  {
    id: 'puerto-blest',
    title: 'Puerto Blest y Cascada de los Cántaros',
    schedule: 'Diaria | Zarpada 10:00 hs - Arribo 17:00 hs',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=650&auto=format&fit=crop',
    description: 'Navegación rústica hacia el Brazo Blest del Lago Nahuel Huapi, internándonos en la Selva Valdiviana fría. Descubrí el mirador de la Cascada de los Cántaros bordeando su río y cruzá de forma opcional al Lago Frías.',
    details: ['Navegación por el brazo más verde y húmedo', 'Opcional navegación verde esmeralda Lago Frías', 'Parque Nacional no incluido en la tasa regular']
  },
  {
    id: 'roca-negra',
    title: 'Roca Negra y Raquetas',
    schedule: 'Lunes a Sábado | 10:00 a 16:00 hs (Queso) / 14:00 a 20:00 hs (Chocolate)',
    image: 'https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=650&auto=format&fit=crop',
    description: 'Espectacular ascenso en vehículos 4x4 por las montañas de Nahuel Huapi, seguido de una amigable caminata con raquetas para nieve de 1 hora por caminos de lengas autóctonos, coronado con una fondue deliciosa en refugio.',
    details: ['Ascenso de tracción 4x4', 'Fondue premium de Queso o de Chocolate fina', 'No apto para mujeres embarazadas']
  },
  {
    id: 'extremo-encantado',
    title: 'Extremo Encantado',
    schedule: 'Diaria | 09:00 a 15:00 hs / 13:00 a 19:00 hs',
    image: 'https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=650&auto=format&fit=crop',
    description: 'Travesía off-road premium combinada con caminata de baja exigencia en raquetas. Incluye almuerzo o merienda en refugio de montaña con acompañamiento musical acústico folclórico en vivo.',
    details: ['Caminata de baja dificultad (20 minutos aprox)', 'Ideal para familias con niños pequeños', 'Catering artesanal de fondue andina']
  },
  {
    id: 'motos-catedral',
    title: 'Motos de Nieve en Catedral',
    schedule: 'Diaria | Salidas programadas cada hora',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=650&auto=format&fit=crop',
    description: 'Un recorrido de 45 minutos en motos de nieve a través de impetuosos arroyos alpinos cubiertos y bosques, partiendo de la base de Cerro Catedral. Incluye charla técnica introductoria de seguridad.',
    details: ['Recorrido guiado de 6 kilómetros con orugas', 'Cascos de uso obligatorio provistos', 'Embarazadas en UTV Defender conducido por guía']
  },
  {
    id: 'ski-nordico',
    title: 'Ski Nórdico Cerro Otto',
    schedule: 'Diaria | 09:00 hs a 17:30 hs',
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=650&auto=format&fit=crop',
    description: 'Experimentá el placer de esquiar a paso firme sobre nieve lisa en un bosque denso de lengas centenarias. Incluye una amigable clase inicial de 1 hora y 15 minutos en grupos reducidos de hasta 14 personas.',
    details: ['Ideal para principiantes absolutos (+5 años)', 'Más de 10 kilómetros de pistas especiales en naturaleza', 'Incluye equipo completo andino']
  },
  {
    id: 'snow-cat',
    title: 'Snow Cat Patagonia',
    schedule: 'Diaria | 08:30 a 19:30 hs',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=650&auto=format&fit=crop',
    description: 'Travesía de exploración por la mítica Ruta 40. Subimos en telesillas de base y ascendemos en potentes orugas (Snowcat) hasta los 2.000 msnm, con paradas de degustación de licores andinos caseros.',
    details: ['Viaje en camiones oruga gigantes', 'Bebida caliente de cortesía', 'Clases y diversión en culipatín en la cima']
  },
  {
    id: 'nieve-limite',
    title: 'Nieve al Límite (Frontera Chile)',
    schedule: 'Diaria | 08:30 a 18:30 hs',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=650&auto=format&fit=crop',
    description: 'Exclusiva expedición hacia la frontera andina con Chile en Paso Cardenal Samoré. Recorremos lagos turquesas prístinos, jugamos en nieve virgen libre de gentío y degustamos un almuerzo de montaña.',
    details: ['Ingreso a la cordillera profunda', 'Almuerzo tradicional de empanadas andinas', 'Llevar pasaporte o DNI vigente obligatoriamente']
  },
  {
    id: 'estepa-defender',
    title: 'Estepa Experience 4x4',
    schedule: 'A Consultar | 09:30 a 15:30 hs',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=650&auto=format&fit=crop',
    description: 'Travesía rural a bordo de camionetas Land Rover Defender en la inmensidad de Estancia San Ramón. Avistaje garantizado de fauna nativa como cóndores y ciervos, finalizando con almuerzo criollo.',
    details: ['Vehículos de expedición 4x4 Defender', 'Desayuno de campo con tortas fritas calientes', 'Guías técnicos de narración histórica']
  },
  {
    id: 'kayak-gutierrez',
    title: 'Kayak en Lago Gutiérrez',
    schedule: 'Todo el Año | Turnos Mañana y Tarde',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=650&auto=format&fit=crop',
    description: 'Navegación silenciosa guiada en kayaks dobles aerodinámicos sobre el espejo transparente de Lago Gutiérrez, rodeado de frondoso sotobosque. Una desconexión pacífica de alta calidad de media jornada.',
    details: ['Apto a partir de los 4 años de edad', 'Incluye todo el equipo técnico e instructores', 'Refrigerio de chocolate caliente y alfajor en la costa']
  }
];

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeAdicionalIdx, setActiveAdicionalIdx] = useState<number>(0);
  const [queryName, setQueryName] = useState<string>('');
  const [queryContact, setQueryContact] = useState<string>('');
  const [queryMsg, setQueryMsg] = useState<string>('');
  const [querySent, setQuerySent] = useState<boolean>(false);

  // Swipe Gestures handlers
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const touchEndY = useRef<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    const minSwipeX = 70;
    const maxSwipeY = 50;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;

    // Trigger slice changes only for horizontal swipes
    if (Math.abs(diffX) > minSwipeX && Math.abs(diffY) < maxSwipeY && Math.abs(diffX) > 1.8 * Math.abs(diffY)) {
      if (diffX > 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }
  };

  // Autoplay Effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        handleNextSlide();
      }, 7000); // Shift slide every 7 seconds
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrevSlide();
      } else if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const jumpToSlide = (idx: number) => {
    setCurrentSlideIndex(idx);
    setSidebarOpen(false);
  };

  const navigateToExcursionById = (id: string) => {
    const idx = SLIDES.findIndex((s) => s.excursionId === id);
    if (idx !== -1) {
      jumpToSlide(idx);
    } else if (id === 'puerto-blest') {
      // If it is inside the adicionales slide (Slide 13)
      const adIdx = SLIDES.findIndex((s) => s.id === 'adicionales');
      if (adIdx !== -1) {
        setActiveAdicionalIdx(0);
        jumpToSlide(adIdx);
      }
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryName || !queryContact) return;
    setQuerySent(true);
    setTimeout(() => {
      setQuerySent(false);
      setQueryName('');
      setQueryContact('');
      setQueryMsg('');
    }, 4500);
  };

  const activeSlide = SLIDES[currentSlideIndex];
  const activeExcursion: Excursion | undefined = activeSlide.excursionId
    ? EXCURSIONS.find((e) => e.id === activeSlide.excursionId)
    : undefined;

  // Print function
  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="relative h-screen bg-bg-deep text-text-main font-sans select-none overflow-y-auto overflow-x-hidden" id="applet-viewport">
      {/* Dynamic snow particles running in background */}
      <SnowParticles />

      {/* Corporate Glass Premium Top Header Navigation bar */}
      <header className="fixed top-0 inset-x-0 h-16 z-40 bg-bg-deep/80 backdrop-blur-md border-b border-brand-ice/10 flex items-center justify-between px-4 md:px-8 no-print" id="applet-top-navbar">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 hover:bg-bg-card/80 text-brand-ice hover:text-brand-fuchsia border border-brand-ice/20 rounded-xl transition-all select-none"
            title="Abrir Índice de Navegación Lateral"
            id="sidebar-toggle-btn"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex select-none items-center gap-2.5 cursor-pointer" onClick={() => jumpToSlide(0)}>
            <SummaLogo variant="fuchsia" size={32} showText={false} />
            <div className="flex flex-col">
              <h1 className="font-display text-xs md:text-sm tracking-wider uppercase text-white font-semibold" style={{ fontFamily: 'Bebas Neue' }}>
                GRUPO <span className="text-white">•</span> <span className="text-[#ff076f]">SUMMA</span>
              </h1>
              <span className="text-[7.5px] text-[#a1a1a6] font-display font-semibold tracking-widest uppercase">
                Capacitación Bariloche 2026
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic slides progression center readout */}
        <div className="hidden sm:flex items-center gap-2" id="slides-top-indicator">
          <BookOpen className="w-4 h-4 text-brand-ice" />
          <span className="text-xs font-display font-bold text-text-muted leading-none">
            {activeSlide.title.toUpperCase()}
          </span>
        </div>

        {/* Right action flags */}
        <div className="flex items-center gap-2 font-display">
          <button
            onClick={triggerPrint}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-brand-fuchsia/10 text-brand-fuchsia border border-brand-fuchsia/30 rounded-xl text-xs font-bold uppercase transition-all hover:bg-brand-fuchsia/20 cursor-pointer shadow-sm"
            title="Imprimir / Exportar catálogo completo a PDF A4"
            id="global-print-btn"
          >
            <Printer className="w-3.5 h-3.5" /> PDF
          </button>
          <div className="text-right hidden md:block">
            <span className="text-[10px] text-text-muted block leading-none uppercase">Capacitación</span>
            <span className="text-[10px] font-bold text-brand-ice block uppercase tracking-wider font-mono">Invierno 2026</span>
          </div>
        </div>
      </header>

      {/* Main Fullscreen Presentation Area */}
      <main
        className="w-full min-h-[calc(100vh-4rem)] pt-20 pb-16 flex flex-col items-center justify-center relative z-20 no-print"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        id="presentation-viewport"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlideIndex}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full min-h-full flex flex-col items-center justify-center p-2.5 md:p-6"
            id={`slide-wrapper-${activeSlide.id}`}
          >
            {/* 1. PORTADA SLIDE */}
            {activeSlide.type === 'portada' && (
              <div className="max-w-4xl w-full text-center flex flex-col items-center justify-center gap-6" id="slide-portada">
                {/* Brand-compliant elegant Logo Cover Card */}
                <div className="p-8 md:p-12 rounded-3xl glass-premium border border-brand-fuchsia/25 shadow-2xl relative max-w-lg w-full cursor-pointer" onClick={() => handleNextSlide()}>
                  <SummaLogo variant="fuchsia" size={120} showText={true} />
                </div>

                <p className="text-xs sm:text-xs uppercase tracking-[0.25em] font-display font-semibold text-white bg-[#ff076f] px-6 py-2.5 rounded-full border border-white/25 inline-block select-none shadow-md">
                  Capacitación Bariloche 2026
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-2">
                  <button
                    onClick={() => jumpToSlide(2)}
                    className="px-6 py-3 bg-[#222224] hover:bg-[#666665]/20 text-white border border-[#666665]/30 rounded-2xl text-xs font-display font-bold uppercase tracking-wider transition-all shadow-md select-none cursor-pointer"
                  >
                    Índice de Excursiones
                  </button>
                  <button
                    onClick={() => jumpToSlide(1)}
                    className="px-6 py-3 bg-[#ff076f] hover:bg-[#ff076f]/85 text-white rounded-2xl text-xs font-display font-bold uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 select-none border border-white/20 cursor-pointer"
                  >
                    Ingresar Presentación <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* 2. MAP COMPONENT SLIDE */}
            {activeSlide.type === 'mapa' && (
              <div className="w-full min-h-[500px] lg:h-[70vh] max-w-7xl" id="slide-map">
                <InteractiveMap />
              </div>
            )}

            {/* 3. TABLE OF CONTENTS / INDICE SLIDE */}
            {activeSlide.type === 'indice' && (
              <div className="w-full min-h-full max-w-7xl flex flex-col gap-4 p-2 md:p-4" id="slide-index">
                <div className="flex flex-col" id="index-title-deck">
                  <span className="text-brand-ice font-display font-bold text-[10px] tracking-widest uppercase">ÍNDICE PRINCIPAL DE APRENDIZAJE</span>
                  <h2 className="text-xl md:text-2xl font-display font-extrabold text-text-main glow-ice uppercase">CARTERA DE EXCURSIONES REGULARES</h2>
                </div>

                {/* Grid layout of excursions cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 pr-2 w-full lg:overflow-y-auto lg:max-h-[64vh]" id="index-excursions-grid">
                  {EXCURSIONS.map((exc) => {
                    const slideIdx = SLIDES.findIndex((s) => s.excursionId === exc.id);
                    return (
                      <div
                        key={exc.id}
                        id={`index-card-${exc.id}`}
                        onClick={() => jumpToSlide(slideIdx)}
                        className="group relative rounded-2xl overflow-hidden glass border border-brand-ice/15 hover:border-brand-fuchsia/40 transition-all duration-300 flex flex-col justify-between cursor-pointer select-none [content-visibility:auto]"
                      >
                        {/* Crop absolute image */}
                        <div className="h-24 relative overflow-hidden">
                          <img
                            src={exc.image}
                            alt={exc.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/90 to-transparent" />
                          <span className="absolute bottom-2 left-3 bg-bg-deep/80 text-[8px] font-bold text-brand-fuchsia border border-brand-fuchsia/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            {exc.category}
                          </span>
                        </div>

                        {/* Card body titles */}
                        <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                          <div>
                            <h3 className="font-display font-bold text-xs text-text-main leading-tight group-hover:text-brand-ice transition-all line-clamp-1">
                              {exc.title.split(' (')[0]}
                            </h3>
                            <p className="text-[10px] text-text-muted mt-1 line-clamp-2 leading-relaxed">
                              {exc.description.slice(0, 75)}...
                            </p>
                          </div>
                          
                          <div className="border-t border-brand-ice/5 pt-2 flex items-center justify-between text-[9px] text-text-muted" id={`index-card-footer-${exc.id}`}>
                            <span className="font-mono text-brand-ice">{exc.schedule.split(' | ')[0]}</span>
                            <span className="text-brand-fuchsia group-hover:translate-x-1 transition-transform">→</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. EXCURSION INDIVIDUAL CONTENT SLIDE */}
            {activeSlide.type === 'excursion' && activeExcursion && (
              <div className="w-full min-h-full max-w-6xl flex flex-col lg:flex-row gap-6 p-1 items-stretch justify-center" id={`slide-exc-${activeExcursion.id}`}>
                {/* Visual Image / highlight card */}
                <div className="w-full lg:w-[45%] h-[240px] sm:h-[320px] lg:min-h-[500px] relative glass rounded-3xl overflow-hidden border border-brand-ice/20 flex flex-col shadow-xl" id="exc-image-frame">
                  <img
                    src={activeExcursion.image}
                    alt={activeExcursion.title}
                    className="absolute inset-0 w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-deep via-bg-deep/30 to-black/30 z-10" />

                  {/* Top-badge categories overlay */}
                  <span className="absolute top-4 left-4 bg-brand-fuchsia/80 text-white font-display font-bold text-[10px] tracking-widest px-3 py-1 rounded-full border border-fuchsia/30 uppercase z-20">
                    DIAPOSITIVA COMERCIAL
                  </span>

                  {/* Highlights section inside image pane for cinematic projection */}
                  <div className="mt-auto p-4 md:p-6 z-20" id="exc-highlights-image-pane">
                    <span className="text-brand-ice font-display font-extrabold text-[10px] tracking-widest uppercase block mb-1">CUALIDADES INVERNALES</span>
                    <ul className="text-xs text-text-main font-sans space-y-1.5" id="exc-bullets">
                      {activeExcursion.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-1.5 leading-snug">
                          <CheckCircle className="w-3.5 h-3.5 text-brand-ice flex-shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sales specs detail sidebar card */}
                <div className="flex-1 glass p-5 md:p-6 rounded-3xl border border-brand-fuchsia/20 flex flex-col justify-between shadow-2xl relative" id="exc-details-frame">
                  <div className="flex flex-col gap-4">
                    <div className="border-b border-brand-ice/15 pb-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 bg-brand-ice/15 text-brand-ice border border-brand-ice/30 rounded-full font-mono text-[9px] font-bold tracking-wider uppercase">
                          {activeExcursion.category}
                        </span>
                        <span className="text-[9px] text-text-muted font-display font-bold uppercase tracking-wider">REGULAR GRUPO SUMMA</span>
                      </div>
                      <h2 className="text-xl md:text-3.5xl font-display font-black text-text-main leading-tight tracking-tight mt-1">
                        {activeExcursion.title}
                      </h2>
                    </div>

                    {/* Paragraph representation */}
                    <p className="text-xs md:text-[13px] text-text-muted leading-relaxed font-sans">
                      {activeExcursion.description}
                    </p>

                    {/* Fast specs boxes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="exc-fast-info-fields">
                      <div className="bg-bg-deep/50 p-2.5 rounded-xl border border-brand-ice/5 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-brand-ice flex-shrink-0" />
                        <div>
                          <span className="text-[8px] text-text-muted block uppercase">Horario de Salidas</span>
                          <span className="text-[11px] font-display font-semibold text-text-main line-clamp-1">{activeExcursion.schedule.replace('Diaria | ', '')}</span>
                        </div>
                      </div>
                      <div className="bg-bg-deep/50 p-2.5 rounded-xl border border-brand-ice/5 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-brand-fuchsia flex-shrink-0" />
                        <div>
                          <span className="text-[8px] text-text-muted block uppercase">Frecuencia Semanal</span>
                          <span className="text-[11px] font-display font-semibold text-text-main line-clamp-1">{activeExcursion.days}</span>
                        </div>
                      </div>
                    </div>

                    {/* Sales tips argumentations */}
                    <div className="bg-bg-deep/30 border-l-4 border-brand-fuchsia p-3.5 rounded-r-xl" id="exc-selling-tips-holder">
                      <strong className="text-[10px] text-brand-fuchsia font-display font-black tracking-widest block uppercase mb-1">Secretos Comerciales para Vendedores:</strong>
                      <ul className="text-[11px] text-text-muted space-y-1.5 pl-1" id="exc-tips-list">
                        {activeExcursion.tips.map((t, i) => (
                          <li key={i} className="leading-relaxed">
                            💡 {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Disclaimers & Additional facts */}
                    {activeExcursion.additionalInfo.length > 0 && (
                      <div className="text-[10px] text-text-muted leading-snug" id="exc-disclaimers">
                        <span className="font-display font-black tracking-wider text-[9px] uppercase text-brand-ice block mb-1">Información Adicional de Reserva:</span>
                        <p className="pl-1">
                          {activeExcursion.additionalInfo.join(' • ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-brand-ice/10 text-[10px] text-text-muted flex justify-between tracking-wide uppercase font-mono">
                    <span>Ventas Corporativas</span>
                    <span className="text-brand-ice font-bold">Summa 2026</span>
                  </div>
                </div>
              </div>
            )}

            {/* 5. TRAVESÍAS ADICIONALES SUB-DASHBOARD (Slide 14) */}
            {activeSlide.type === 'adicionales' && (
              <div className="w-full min-h-full max-w-7xl flex flex-col lg:flex-row gap-5 p-2" id="slide-additional-catalog">
                {/* Horizontal side options lists */}
                <div className="w-full lg:w-[280px] flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible no-print pb-2 lg:pb-0" id="additional-scrollers">
                  {ADICIONALES_EXCURSIONS.map((ad, idx) => (
                    <button
                      key={ad.id}
                      id={`additional-tab-btn-${ad.id}`}
                      onClick={() => setActiveAdicionalIdx(idx)}
                      className={`flex-shrink-0 lg:flex-shrink p-3 rounded-xl border text-left transition-all w-[180px] lg:w-full tracking-wide select-none ${
                        activeAdicionalIdx === idx
                          ? 'bg-brand-ice/20 border-brand-ice text-brand-ice shadow-sm'
                          : 'bg-bg-card/45 border-brand-ice/10 hover:border-brand-ice/20 text-text-muted hover:text-text-main'
                      }`}
                    >
                      <h4 className="font-display font-bold text-xs uppercase line-clamp-1">{ad.title}</h4>
                      <p className="text-[9px] font-mono mt-0.5 opacity-75">{ad.schedule.split(' | ')[0]}</p>
                    </button>
                  ))}
                </div>

                {/* Big Details display card */}
                {ADICIONALES_EXCURSIONS[activeAdicionalIdx] && (
                  <div className="flex-1 glass p-5 md:p-6 rounded-3xl border border-brand-ice/15 flex flex-col md:flex-row gap-6 shadow-xl" id="additional-details-viewport">
                    {/* Visual miniature */}
                    <div className="w-full md:w-[45%] h-[180px] md:h-full rounded-2xl overflow-hidden relative border border-brand-ice/10 flex-shrink-0 shadow-inner">
                      <img
                        src={ADICIONALES_EXCURSIONS[activeAdicionalIdx].image}
                        alt={ADICIONALES_EXCURSIONS[activeAdicionalIdx].title}
                        className="w-full h-full object-cover select-none"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/95 via-bg-deep/20 to-transparent" />
                    </div>

                    {/* Core texts specs */}
                    <div className="flex-1 flex flex-col justify-between gap-4" id="adicional-card-content">
                      <div className="flex flex-col gap-3">
                        <div>
                          <span className="text-[9.5px] text-brand-fuchsia font-display font-extrabold uppercase tracking-widest block mb-0.5">CATÁLOGO ADICIONAL DE INVIERNO</span>
                          <h3 className="text-lg md:text-2xl font-display font-extrabold text-text-main uppercase">
                            {ADICIONALES_EXCURSIONS[activeAdicionalIdx].title}
                          </h3>
                        </div>

                        <div className="text-xs bg-bg-deep/50 p-3 rounded-xl border border-brand-ice/5 font-mono text-brand-ice">
                          🕗 {ADICIONALES_EXCURSIONS[activeAdicionalIdx].schedule}
                        </div>

                        <p className="text-xs text-text-muted leading-relaxed font-sans">
                          {ADICIONALES_EXCURSIONS[activeAdicionalIdx].description}
                        </p>

                        <div className="space-y-1.5" id="ad-bullets">
                          <span className="text-[9px] text-brand-ice font-display font-bold uppercase tracking-wider block">Condicionantes Logísticos:</span>
                          {ADICIONALES_EXCURSIONS[activeAdicionalIdx].details.map((bullet, k) => (
                            <div key={k} className="flex items-center gap-1 text-xs text-text-muted">
                              <span className="w-1.5 h-1.5 bg-brand-fuchsia rounded-full flex-shrink-0" />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="text-[9px] text-text-muted pt-3 border-t border-brand-ice/5 flex items-center justify-between">
                        <span>Travesías Premium</span>
                        <span>Grupo Summa 2026</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 6. EXPERIENCIAS NOCTURNAS PREMIUM (Slide 15) */}
            {activeSlide.type === 'nocturnas' && (
              <div className="w-full min-h-full max-w-7xl flex flex-col gap-4" id="slide-nocturnas">
                <div className="flex justify-between items-end border-b border-brand-ice/15 pb-2" id="nocturnas-heading-dock">
                  <div>
                    <span className="text-brand-fuchsia font-display font-bold text-[10px] tracking-widest uppercase">EXPERIENCIAS NOCTURNAS DE ALTO PRESUPUESTO</span>
                    <h2 className="text-xl md:text-2.5xl font-display font-extrabold text-text-main glow-fuchsia uppercase">NOCHE VIP EN LA MONTAÑA SANTA</h2>
                  </div>
                  <span className="hidden sm:inline bg-brand-fuchsia/10 text-brand-fuchsia border border-brand-fuchsia/30 px-3 py-1 rounded-full text-xs font-bold uppercase font-display select-none">
                    Exclusivísimo
                  </span>
                </div>

                {/* 3 cards: La Cueva, Noche Nordica, Arelauquen. Highly graphical */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-2 w-full lg:overflow-y-auto" id="nocturnas-cards-wrapper">
                  {/* Card 1: La Cueva */}
                  <div className="glass rounded-3xl p-5 border border-brand-ice/15 hover:border-brand-fuchsia/50 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-lg [content-visibility:auto]">
                    {/* Dark gradient visual layer background overlay */}
                    <div className="absolute inset-0 opacity-15 overflow-hidden pointer-events-none rounded-3xl">
                      <img src="https://images.unsplash.com/photo-1489674262291-03612d4d98a0?q=80&w=650&auto=format&fit=crop" className="w-full h-full object-cover scale-110" alt="La cueva" referrerPolicy="no-referrer" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] bg-brand-fuchsia text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">La Cueva</span>
                        <Flame className="w-4.5 h-4.5 text-brand-fuchsia" />
                      </div>
                      <h4 className="font-display font-bold text-sm tracking-wide text-text-main">Motos de Nieve & Restó Secreto</h4>
                      <p className="text-[11px] text-text-muted leading-relaxed">
                        Conducí una potente moto de nieve biplaza bajo el manto estrellado de Cerro Catedral y cená en un cálido refugio de montaña de alta exigencia tallado de forma natural en la roca basáltica.
                      </p>
                      <div className="text-[10px] text-brand-ice font-mono bg-brand-ice/10 p-2 rounded-xl">
                        🕣 Diarias: 17:30 a 21:30 | 20:30 a 00:30
                      </div>
                    </div>
                    <div className="pt-4 border-t border-brand-ice/5 mt-4 text-[10px] text-text-muted flex justify-between relative z-10">
                      <span>Platos en brasas y fondue</span>
                      <span className="text-brand-fuchsia font-bold cursor-pointer hover:underline" onClick={() => navigateToExcursionById('la-cueva')}>VER FICHA →</span>
                    </div>
                  </div>

                  {/* Card 2: Noche Nordica */}
                  <div className="glass rounded-3xl p-5 border border-brand-ice/15 hover:border-brand-fuchsia/50 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-lg [content-visibility:auto]">
                    <div className="absolute inset-0 opacity-15 overflow-hidden pointer-events-none rounded-3xl">
                      <img src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=650&auto=format&fit=crop" className="w-full h-full object-cover scale-110" alt="Noche nordica" referrerPolicy="no-referrer" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] bg-brand-ice text-bg-deep px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Noche Nórdica</span>
                        <Snowflake className="w-4.5 h-4.5 text-brand-ice" />
                      </div>
                      <h4 className="font-display font-bold text-sm tracking-wide text-text-main">Bosque de Lengas & Antorchas</h4>
                      <p className="text-[11px] text-text-muted leading-relaxed">
                        Travesía rústica sobre el silencioso bosque de lengas alto. Incluye paradas para degustación de vino caliente tradicional Glühwein y chocolate andino artesanal junto a imponentes fogones al aire libre.
                      </p>
                      <div className="text-[10px] text-brand-ice font-mono bg-brand-ice/10 p-2 rounded-xl">
                        🕣 Diarias: 19:00 a 22:30 | 22:00 a 01:30
                      </div>
                    </div>
                    <div className="pt-4 border-t border-brand-ice/5 mt-4 text-[10px] text-text-muted flex justify-between relative z-10">
                      <span>Fogón y chocolate caliente</span>
                      <span className="text-brand-fuchsia font-bold cursor-pointer hover:underline" onClick={() => navigateToExcursionById('noche-nordica')}>VER FICHA →</span>
                    </div>
                  </div>

                  {/* Card 3: Refugio Arelauquen */}
                  <div className="glass rounded-3xl p-5 border border-brand-ice/15 hover:border-brand-fuchsia/50 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-lg [content-visibility:auto]">
                    <div className="absolute inset-0 opacity-15 overflow-hidden pointer-events-none rounded-3xl">
                      <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=650&auto=format&fit=crop" className="w-full h-full object-cover scale-110" alt="Arelauquen" referrerPolicy="no-referrer" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] bg-yellow-500 text-bg-deep px-2 py-0.5 rounded-full font-black uppercase tracking-wide">Arelauquen VIP</span>
                        <Award className="w-4.5 h-4.5 text-yellow-500" />
                      </div>
                      <h4 className="font-display font-bold text-sm tracking-wide text-text-main">Land Rover Defender 4x4 & Fondue</h4>
                      <p className="text-[11px] text-text-muted leading-relaxed">
                        Ascenso off-road y motos de nieve, culminando en un imponente mirador hacia los lagos Nahuel Huapi y Gutiérrez. Espectacular cena gourmet libre de fondues suizas con canilla libre de bebidas.
                      </p>
                      <div className="text-[10px] text-brand-ice font-mono bg-brand-ice/10 p-2 rounded-xl">
                        🕣 Diarias: 17:30 a 21:00 | 20:15 a 23:45
                      </div>
                    </div>
                    <div className="pt-4 border-t border-brand-ice/5 mt-4 text-[10px] text-text-muted flex justify-between relative z-10">
                      <span>Vistas aéreas espectaculares</span>
                      <span className="text-brand-fuchsia font-bold cursor-pointer hover:underline" onClick={() => navigateToExcursionById('refugio-arelauquen')}>VER FICHA →</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 7. RECOMMENDATION ENGINE SLIDE (Slide 16) */}
            {activeSlide.type === 'recomendador' && (
              <div className="w-full min-h-full max-w-7xl flex flex-col gap-3" id="slide-recomender">
                <div className="flex flex-col border-b border-brand-ice/15 pb-2" id="recomender-titles">
                  <span className="text-brand-ice font-display font-bold text-[10px] tracking-widest uppercase">SEGMENTACIÓN DE ITINERARIOS TURÍSTICOS</span>
                  <h2 className="text-xl md:text-2.5xl font-display font-extrabold text-text-main glow-ice uppercase">RECOMENDADOR DE RUTAS CLIENTE-ESPECÍFICO</h2>
                </div>
                <div className="flex-1" id="recommender-comp-plug">
                  <Recommender onNavigateToExcursion={navigateToExcursionById} />
                </div>
              </div>
            )}

            {/* 8. QUIZ SECTION / CERTIFICATE SLIDE (Slide 17) */}
            {activeSlide.type === 'quiz' && (
              <div className="w-full min-h-full flex flex-col items-center justify-center p-2" id="slide-quiz">
                <QuizSection />
              </div>
            )}

            {/* 9. CLOSING / CIERRE CONTACT SLIDE (Slide 18) */}
            {activeSlide.type === 'cierre' && (
              <div className="w-full min-h-full max-w-6xl flex flex-col lg:flex-row gap-6 p-2 items-center justify-center" id="slide-closing">
                {/* Contact information pane */}
                <div className="w-full lg:w-[45%] glass p-6 md:p-8 rounded-3xl border border-brand-ice/15 flex flex-col justify-between shadow-xl" id="contact-info-panel">
                  <div className="flex flex-col gap-4">
                    <div className="border-b border-brand-ice/15 pb-3 flex flex-col items-center text-center">
                      <SummaLogo variant="fuchsia" size={60} showText={false} className="mb-2" />
                      <span className="text-brand-fuchsia font-display font-black text-[9px] tracking-widest uppercase">CONTACTO COMERCIAL GRUPO SUMMA</span>
                      <h2 className="text-xl md:text-4xl font-display font-black text-text-main leading-none mt-1">¿DUDAS?</h2>
                      <p className="text-xs text-text-muted mt-2">Canal exclusivo de atención especializada para agentes comerciales y distribuidores.</p>
                    </div>

                    <div className="space-y-4" id="address-block">
                      {/* Address */}
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-brand-ice/10 rounded-xl text-brand-ice mt-0.5 flex-shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="text-[10px] text-brand-ice uppercase block">Oficina Central Bariloche:</strong>
                          <span className="text-xs text-text-main font-sans">Villegas 222, San Carlos de Bariloche, Argentina</span>
                        </div>
                      </div>

                      {/* WhatsApp Link directly */}
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-brand-fuchsia/10 rounded-xl text-brand-fuchsia mt-0.5 flex-shrink-0">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="text-[10px] text-brand-fuchsia uppercase block">WhatsApp Operativo:</strong>
                          <a
                            href="https://wa.me/5492944161669"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-text-main hover:text-brand-fuchsia hover:underline font-mono"
                          >
                            +54 9 2944 16-1669
                          </a>
                        </div>
                      </div>

                      {/* Correo */}
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-brand-ice/10 rounded-xl text-brand-ice mt-0.5 flex-shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="text-[10px] text-brand-ice uppercase block">Email de Distribución:</strong>
                          <a
                            href="mailto:ventas@gruposumma.com"
                            className="text-xs text-text-main hover:text-brand-ice hover:underline font-mono"
                          >
                            ventas@gruposumma.com
                          </a>
                        </div>
                      </div>

                      {/* Instagram */}
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-brand-fuchsia/10 rounded-xl text-brand-fuchsia mt-0.5 flex-shrink-0">
                          <Instagram className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="text-[10px] text-brand-fuchsia uppercase block">Instagram Oficial:</strong>
                          <a
                            href="https://instagram.com/gruposumma"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-text-main hover:text-brand-fuchsia hover:underline font-mono"
                          >
                            @gruposumma
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[9.5px] text-text-muted mt-6 border-t border-brand-ice/5 pt-3 leading-snug">
                    Uso exclusivo para agencias de viajes asociadas. Grupo Summa no comercializa de forma minorista directa en canales informales.
                  </p>
                </div>

                {/* Simulated Inquiry interactive box */}
                <form
                  onSubmit={handleContactSubmit}
                  className="flex-1 glass p-6 md:p-8 rounded-3xl border border-brand-fuchsia/20 flex flex-col justify-between h-full shadow-2xl relative"
                  id="inquiry-terminal"
                >
                  <div className="flex flex-col gap-4">
                    <div className="border-b border-brand-ice/10 pb-2">
                      <span className="text-[9px] text-brand-fuchsia font-display font-medium tracking-wider uppercase block">CANAL DIGITAL SUMMA</span>
                      <h3 className="text-lg font-display font-extrabold text-text-main">ENVÍO DE SOLICITUD DE COTIZACIONES</h3>
                    </div>

                    {querySent ? (
                      <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-2xl flex flex-col items-center text-center my-6 animate-fade-in" id="query-sucess-box">
                        <CheckCircle className="w-12 h-12 text-green-400 mb-3 animate-bounce" />
                        <h4 className="font-display font-bold text-sm text-green-300">¡Solicitud Procesada Exitosamente!</h4>
                        <p className="text-xs text-text-muted mt-2 max-w-xs leading-relaxed">
                          La consulta simulada ha sido enviada al servidor de demostración de Grupo Summa. Se responderá al correo electrónico adjuntado en menos de 15 minutos en producción.
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3.5" id="cierre-form-fields">
                        <div>
                          <label className="text-[9px] text-brand-ice font-display font-bold uppercase block mb-1">Nombre Comercial de Agencia / Agente:</label>
                          <input
                            type="text"
                            required
                            value={queryName}
                            onChange={(e) => setQueryName(e.target.value)}
                            placeholder="Ej: Travel Patagonia Mayorista"
                            className="w-full bg-bg-deep/70 border border-brand-ice/20 focus:border-brand-fuchsia text-text-main text-xs px-3 py-2 rounded-xl outline-none transition-all placeholder:text-text-muted/30 font-sans"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-brand-ice font-display font-bold uppercase block mb-1">E-mail o WhatsApp de Contacto:</label>
                          <input
                            type="text"
                            required
                            value={queryContact}
                            onChange={(e) => setQueryContact(e.target.value)}
                            placeholder="Ej: contacto@travelpatagonia.com"
                            className="w-full bg-bg-deep/70 border border-brand-ice/20 focus:border-brand-fuchsia text-text-main text-xs px-3 py-2 rounded-xl outline-none transition-all placeholder:text-text-muted/30 font-sans"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-brand-ice font-display font-bold uppercase block mb-1">Consulta Adicional (Cupos o Salidas Especiales):</label>
                          <textarea
                            value={queryMsg}
                            rows={3}
                            onChange={(e) => setQueryMsg(e.target.value)}
                            placeholder="Ej: Solicito cotización regular para un contingente corporativo de 25 personas..."
                            className="w-full bg-bg-deep/70 border border-brand-ice/20 focus:border-brand-fuchsia text-text-main text-xs px-3 py-2 rounded-xl outline-none transition-all resize-none placeholder:text-text-muted/30 font-sans leading-relaxed"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-brand-ice hover:bg-brand-ice/85 text-bg-deep rounded-xl text-xs font-display font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-glow-ice select-none"
                        >
                          Enviar Solicitud <Send className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="text-[9px] text-text-muted mt-4 pt-3 border-t border-brand-ice/5 text-center">
                    Simulación de Ventas • GRUPO SUMMA Bariloche
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate Glass Footer Navigation Actions bar */}
      <footer className="fixed bottom-0 inset-x-0 h-14 z-30 bg-bg-deep/80 backdrop-blur-md border-t border-brand-ice/10 flex items-center justify-between px-4 md:px-8 select-none no-print" id="applet-player-footer">
        {/* Play / Autoplay controls on the left */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-lg border transition-all ${
              isPlaying
                ? 'bg-brand-fuchsia/20 border-brand-fuchsia text-brand-fuchsia'
                : 'bg-bg-card hover:bg-bg-card/70 border-brand-ice/10 text-brand-ice'
            }`}
            title={isPlaying ? 'Pausar ciclo automático de diapositivas' : 'Iniciar ciclo automático de diapositivas (Cada 7 segundos)'}
            id="control-autoplay-btn"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <span className="hidden sm:inline text-[10px] text-text-muted font-display font-bold uppercase tracking-wider px-2">Autoplay</span>
        </div>

        {/* Slides Counter Indicator in middle */}
        <div className="flex items-center gap-1 bg-bg-card border border-brand-ice/15 px-4 py-1.5 rounded-full" id="slides-counter">
          <span className="text-xs font-mono font-black text-brand-ice">
            {String(currentSlideIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-[10px] text-text-muted font-mono">/</span>
          <span className="text-xs font-mono font-bold text-text-muted">
            {String(SLIDES.length).padStart(2, '0')}
          </span>
        </div>

        {/* Left and Right slide flippers on right side */}
        <div className="flex items-center gap-2">
          {/* Main Table-of-contents fast navigation action */}
          <button
            onClick={() => jumpToSlide(2)}
            className="p-2 hover:bg-bg-card text-brand-ice hover:text-brand-fuchsia border border-brand-ice/15 rounded-lg select-none transition-all mr-1"
            title="Ir directo al Índice interactivo"
            id="footer-index-shortcut-btn"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={handlePrevSlide}
            className="p-2 bg-bg-card hover:bg-bg-card/70 border border-brand-ice/15 text-brand-ice rounded-lg select-none transition-all"
            title="Slide Anterior (Flecha izquierda)"
            id="footer-prev-btn"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={handleNextSlide}
            className="p-2 bg-bg-card hover:bg-bg-card/70 border border-brand-ice/15 text-brand-ice rounded-lg select-none transition-all"
            title="Siguiente Slide (Flecha derecha)"
            id="footer-next-btn"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </footer>

      {/* Flyout Sidebar interactive list (collapsible sidebar) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop layer clickable */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black z-50 no-print"
              id="sidebar-backdrop"
            />

            {/* Main scrollable sidebar card */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[240px] md:w-[280px] bg-bg-deep border-r border-brand-ice/10 z-50 flex flex-col p-5 shadow-2xl no-print select-none h-full"
              id="sidebar-card"
            >
              {/* Header with closing trigger */}
              <div className="flex items-center justify-between border-b border-brand-ice/10 pb-4 mb-4">
                <div className="flex flex-col">
                  <h3 className="font-display font-black text-xs text-text-main uppercase tracking-widest leading-none">ÍNDICE DE EXPEDICIÓN</h3>
                  <span className="text-[9px] text-brand-ice font-mono mt-1 uppercase">Grupo Summa 2026</span>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 text-text-muted hover:text-brand-fuchsia transition-colors"
                  id="close-sidebar-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable listing content */}
              <div className="flex-1 overflow-y-auto space-y-1 pr-1" id="sidebar-slots">
                {SLIDES.map((slide, idx) => {
                  const isCurrent = currentSlideIndex === idx;
                  return (
                    <button
                      key={slide.id}
                      id={`sidebar-item-${slide.id}`}
                      onClick={() => jumpToSlide(idx)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-3 transition-all select-none ${
                        isCurrent
                          ? 'bg-brand-ice/15 border-brand-ice text-brand-ice font-bold shadow-sm'
                          : 'bg-transparent border-transparent hover:bg-bg-card hover:border-brand-ice/5 text-text-muted hover:text-main'
                      }`}
                    >
                      <span className="font-mono text-[9.5px] opacity-70 w-5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="truncate flex-1">
                        <span className="text-[11px] block truncate font-display font-medium uppercase tracking-wide">
                          {slide.title.split(' (')[0]}
                        </span>
                        <span className="text-[8px] opacity-60 block leading-none font-mono tracking-widest uppercase">
                          {slide.type === 'excursion' ? 'Excursión' : slide.type === 'nocturnas' ? 'Nocturna VIP' : slide.type}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sidebar bottom signature */}
              <div className="pt-4 border-t border-brand-ice/15 text-[10px] text-text-muted flex items-center justify-between mt-4">
                <span>Versión De Aprendizaje</span>
                <span className="text-brand-fuchsia font-bold">2026</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hidden printable A4 compilation section. Automatically handles window.print() requests cleanly. */}
      <PrintView />
    </div>
  );
}

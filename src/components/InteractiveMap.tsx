import { useState } from 'react';
import { ZONES } from '../data';
import { Zone } from '../types';
import { MapPin, Info, Car, Clock, Compass } from 'lucide-react';

const ZONE_COLORS: Record<string, string> = {
  centro: '#ef4444',      // Red (1)
  bustillo: '#3b82f6',    // Blue (2)
  'km-8-10': '#10b981',   // Green (3)
  'km-11-15': '#f97316',  // Orange (4)
  'llao-llao': '#8b5cf6', // Purple (5)
  catedral: '#06b6d4',   // Cyan (6)
  aeropuerto: '#64748b'  // Slate Gray (✈)
};

const ZONE_NUMBERS: Record<string, string> = {
  centro: '1',
  bustillo: '2',
  'km-8-10': '3',
  'km-11-15': '4',
  'llao-llao': '5',
  catedral: '6',
  aeropuerto: '✈'
};

export default function InteractiveMap() {
  const [selectedZone, setSelectedZone] = useState<Zone>(ZONES[0]);

  const activeColor = ZONE_COLORS[selectedZone.id] || '#ff076f';

  return (
    <div className="w-full h-full flex flex-col xl:flex-row gap-6 p-4 md:p-6 text-text-main animate-fadeIn" id="map-main-container">
      {/* Visual Map Side */}
      <div className="flex-1 relative glass rounded-3xl overflow-hidden min-h-[380px] md:min-h-[480px] flex flex-col border border-brand-fuchsia/25 shadow-2xl" id="map-visual-card">
        {/* Scenic lake backdrop with dark elegant overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1594917540243-7f212263aa26?q=80&w=1400&auto=format&fit=crop"
            alt="Bariloche Lago Nahuel Huapi"
            className="w-full h-full object-cover select-none brightness-[0.35] saturation-120"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/95 via-bg-deep/75 to-transparent z-10" />
        </div>

        {/* Brand visual watermark or Floating Header */}
        <div className="absolute top-4 left-4 z-20 glass px-4 py-2.5 rounded-xl flex items-center gap-2 border border-brand-fuchsia/20 shadow-md no-print" id="map-header-labels">
          <Compass className="w-5 h-5 text-brand-fuchsia animate-spin-slow" />
          <div>
            <h3 className="font-display font-medium text-xs tracking-wider uppercase text-brand-fuchsia">Zonas Hoteleras | San Carlos de Bariloche</h3>
            <p className="text-[10px] text-text-muted">Tocá cada zona del mapa para analizar hoteles y tips de venta</p>
          </div>
        </div>

        {/* SVG Interactive Overlay Area */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-4 mt-8" id="interactive-svg-wrapper">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full max-w-[650px] max-h-[450px] select-none scale-105 drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
          >
            {/* Lago Nahuel Huapi custom glowing blue outline path */}
            <path
              d="M 5,20 C 15,10 40,5 60,15 C 65,18 70,12 80,18 C 90,24 95,45 85,55 C 75,65 60,50 50,55 C 40,60 30,58 20,52 C 10,46 -5,30 5,20 Z"
              fill="rgba(59, 130, 246, 0.12)"
              stroke="rgba(96, 165, 250, 0.45)"
              strokeWidth="1.0"
              strokeDasharray="4 2"
              className="animate-pulse"
            />

            {/* Avenida Bustillo & Lake Shore network connections matching exact node spots */}
            {/* Llao Llao (26,15) -> Bustillo (50,48) -> Centro (52,70) */}
            <path
              d="M 26,15 Q 38,30 50,48 T 52,70"
              fill="none"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="2"
              className="drop-shadow-[0_0_4px_rgba(255,255,255,0.2)]"
            />

            {/* Shore road branching to Km 8-10 (74,55) and Km 11-15 (86,42) */}
            <path
              d="M 50,48 Q 62,50 74,55 T 86,42"
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.8"
            />

            {/* Cerro Catedral Mountain route branch (Km 8-10 -> Catedral 83,22) */}
            <path
              d="M 74,55 L 83,22"
              fill="none"
              stroke="rgba(255, 255, 255, 0.18)"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />

            {/* Aeropuerto connection branch (Centro -> Aeropuerto 58,90) */}
            <path
              d="M 52,70 L 58,90"
              fill="none"
              stroke="rgba(255, 255, 255, 0.18)"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />

            {/* Interactive colored hotspot badges mirroring the exact layout of pdf map */}
            {ZONES.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              const color = ZONE_COLORS[zone.id] || '#ff076f';
              const labelNum = ZONE_NUMBERS[zone.id] || '•';

              return (
                <g
                  key={zone.id}
                  id={`hotspot-node-${zone.id}`}
                  onClick={() => setSelectedZone(zone)}
                  className="cursor-pointer group"
                >
                  {/* Pulsating outer focus ring when selected */}
                  {isSelected && (
                    <circle
                      cx={zone.coordinates.x}
                      cy={zone.coordinates.y}
                      r={7.5}
                      fill="none"
                      stroke={color}
                      strokeWidth="1.5"
                      className="animate-ping"
                      style={{
                        transformOrigin: `${zone.coordinates.x}% ${zone.coordinates.y}%`,
                        animationDuration: '2.5s'
                      }}
                    />
                  )}

                  {/* Outer glowing circle container */}
                  <circle
                    cx={zone.coordinates.x}
                    cy={zone.coordinates.y}
                    r={isSelected ? 5.5 : 4.5}
                    fill={color}
                    className="transition-all duration-300 group-hover:scale-125 shadow-lg"
                    style={{ transformOrigin: `${zone.coordinates.x}px ${zone.coordinates.y}px` }}
                  />

                  {/* White circle padding for real look */}
                  <circle
                    cx={zone.coordinates.x}
                    cy={zone.coordinates.y}
                    r={isSelected ? 4.0 : 3.2}
                    fill="#161617"
                  />

                  {/* Inner colored circle for numbering */}
                  <circle
                    cx={zone.coordinates.x}
                    cy={zone.coordinates.y}
                    r={isSelected ? 3.3 : 2.5}
                    fill={color}
                  />

                  {/* Clean number labels / symbols inside the circular marker */}
                  <text
                    x={zone.coordinates.x}
                    y={zone.coordinates.y + (zone.id === 'aeropuerto' ? 0.7 : 1.0)}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={isSelected ? '2.8' : '2.2'}
                    fontWeight="bold"
                    fontFamily="Montserrat"
                    className="pointer-events-none select-none text-[2.5px]"
                  >
                    {labelNum}
                  </text>

                  {/* Floating textual label offset below or above */}
                  <text
                    x={zone.coordinates.x}
                    y={zone.coordinates.y + (isSelected ? 9 : 8)}
                    textAnchor="middle"
                    fill={isSelected ? '#ffffff' : '#a1a1a6'}
                    fontSize={isSelected ? '2.8' : '2.3'}
                    fontWeight={isSelected ? 'bold' : 'normal'}
                    fontFamily="Montserrat"
                    className="transition-all duration-300 pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] uppercase tracking-wide"
                  >
                    {zone.name.split(' (')[0].replace('Centro de Bariloche', 'Centro Cívico')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Gorgeous Legend aligned strictly with the map pdf */}
        <div className="mt-auto p-4 z-20 grid grid-cols-3 sm:grid-cols-4 gap-2 text-[10px] bg-bg-deep/85 backdrop-blur-md border-t border-brand-fuchsia/10 justify-around no-print" id="map-legend">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
            <span className="text-text-muted">1. Centro Cívico</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
            <span className="text-text-muted">2. Av. Bustillo</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
            <span className="text-text-muted">3. Km 8 a 10</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f97316]" />
            <span className="text-text-muted">4. Km 11 a 15</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]" />
            <span className="text-text-muted">5. Llao Llao</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" />
            <span className="text-text-muted">6. Cerro Catedral</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#64748b]" />
            <span className="text-text-muted">7. Aeropuerto BRC</span>
          </div>
        </div>
      </div>

      {/* Commercial Specs Sidebar Side */}
      <div className="w-full xl:w-[410px] flex flex-col gap-4" id="map-sidebar">
        {/* Selected Zone Quick Select */}
        <div className="grid grid-cols-4 sm:grid-cols-7 xl:grid-cols-3 gap-1.5 no-print" id="zone-quick-chips">
          {ZONES.map((z) => {
            const zColor = ZONE_COLORS[z.id] || '#ff076f';
            const isSel = selectedZone.id === z.id;
            return (
              <button
                key={z.id}
                id={`chip-${z.id}`}
                onClick={() => setSelectedZone(z)}
                style={{
                  borderColor: isSel ? zColor : 'rgba(255,255,255,0.08)',
                  backgroundColor: isSel ? `${zColor}20` : 'rgba(34,34,36,0.5)',
                  color: isSel ? '#ffffff' : '#a1a1a6'
                }}
                className="px-1.5 py-1.5 text-[10px] sm:text-xs font-display tracking-wider font-semibold rounded-lg border transition-all text-center uppercase cursor-pointer"
              >
                {z.id === 'km-8-10' ? 'Km 8-10' : z.id === 'km-11-15' ? 'Km 11-15' : z.id}
              </button>
            );
          })}
        </div>

        {/* Selected Zone Description Glass Panel */}
        <div
          style={{ borderColor: `${activeColor}30` }}
          className="flex-1 glass p-5 md:p-6 rounded-3xl border flex flex-col justify-between shadow-2xl transition-all duration-300"
          id="selected-zone-display-panel"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between border-b border-brand-fuchsia/15 pb-3">
              <div>
                <span
                  style={{ color: activeColor }}
                  className="font-display font-semibold text-[10px] tracking-widest uppercase"
                >
                  ZONA {ZONE_NUMBERS[selectedZone.id]} | OPERATIVA SUMMA
                </span>
                <h2 className="text-xl md:text-2xl font-display font-bold text-text-main leading-tight">
                  {selectedZone.name}
                </h2>
              </div>
              <div
                style={{ backgroundColor: `${activeColor}15` }}
                className="p-2.5 rounded-xl transition-all duration-300"
                id="selected-map-icon-bg"
              >
                <MapPin style={{ color: activeColor }} className="w-5 h-5" />
              </div>
            </div>

            {/* Travel metrics in Area */}
            <div className="grid grid-cols-2 gap-3" id="selected-zone-stats">
              <div className="bg-bg-deep/50 p-3 rounded-xl border border-white/5 flex items-center gap-2.5">
                <Clock style={{ color: activeColor }} className="w-4 h-4 flex-shrink-0" />
                <div>
                  <span className="text-[9px] text-text-muted block uppercase tracking-wide">Desde el Centro</span>
                  <span className="text-xs font-display font-bold text-text-main">{selectedZone.time}</span>
                </div>
              </div>
              <div className="bg-bg-deep/50 p-3 rounded-xl border border-white/5 flex items-center gap-2.5">
                <Car className="w-4 h-4 text-brand-fuchsia flex-shrink-0" />
                <div>
                  <span className="text-[9px] text-text-muted block uppercase tracking-wide">Distancia Km</span>
                  <span className="text-xs font-display font-bold text-text-main">{selectedZone.distance}</span>
                </div>
              </div>
            </div>

            {/* Hotel Inventory in Area */}
            <div>
              <span style={{ color: activeColor }} className="text-xs font-display font-bold uppercase tracking-wider block mb-2">
                Principales Hoteles de Referencia:
              </span>
              <div className="flex flex-wrap gap-1.5" id="zone-hotels-list">
                {selectedZone.hotels.map((hotel, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1.5 bg-bg-deep/95 rounded-lg text-text-main border border-white/5 font-semibold font-sans hover:border-brand-fuchsia/20 transition-all"
                  >
                    {hotel}
                  </span>
                ))}
              </div>
            </div>

            {/* Commercial strategies and Tips */}
            <div className="mt-1">
              <div className="flex items-center gap-1.5 mb-2">
                <Info className="w-4 h-4 text-brand-fuchsia flex-shrink-0" />
                <span className="text-xs text-brand-fuchsia font-display font-bold uppercase tracking-wider">
                  Lineamientos de Compra & Venta:
                </span>
              </div>
              <ul className="text-xs text-text-muted space-y-2 pl-2 border-l-2 border-brand-fuchsia/30" id="zone-sale-tips-list">
                {selectedZone.commercialTips.map((tip, idx) => (
                  <li key={idx} className="leading-relaxed">
                    • {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ borderColor: `${activeColor}15` }} className="pt-4 border-t mt-5 flex items-center justify-between text-[10px] text-text-muted no-print">
            <span className="font-semibold uppercase tracking-wider">Creadores de Experiencias</span>
            <span className="text-[#ff076f] font-display font-bold tracking-widest">SUMMA 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}

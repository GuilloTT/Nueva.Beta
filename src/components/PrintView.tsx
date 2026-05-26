import { EXCURSIONS, ZONES } from '../data';

export default function PrintView() {
  return (
    <div className="hidden print:block bg-white text-gray-900 p-8 font-sans w-full" id="print-view-document">
      {/* Editorial Corporate Header */}
      <div className="border-b-4 border-blue-900 pb-4 mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-blue-900 uppercase">GRUPO SUMMA</h1>
          <p className="text-sm font-semibold tracking-wide text-gray-500 uppercase">MANUAL DE CAPACITACIÓN COMERCIAL & DE VENTAS</p>
          <p className="text-xs text-gray-400">BARILOCHE — TEMPORADA COMPLETA INVIERNO 2026</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <div className="px-3 py-1.5 bg-blue-900 text-white rounded-lg font-bold text-xs">
            VERSIÓN EXPORTABLE 2026
          </div>
          <span className="text-[10px] text-gray-400 mt-1">Soporte: ventas@gruposumma.com</span>
        </div>
      </div>

      {/* Introduction text */}
      <div className="mb-8" id="print-intros">
        <h2 className="text-lg font-bold text-blue-900 mb-2 uppercase border-b border-gray-200 pb-1">1. INTRODUCCIÓN AL MANUAL COMERCIAL</h2>
        <p className="text-xs text-gray-600 leading-relaxed">
          Este documento constituye la guía oficial de capacitación para el equipo de promoción nacional e internacional de <strong>Grupo Summa</strong>. Reúne el total de los itinerarios terrestres, lacustres y experiencias de aventura invernal en San Carlos de Bariloche vigentes para la temporada 2026. Toda la información ha sido recopilada, verificada y auditada comercialmente.
        </p>
      </div>

      {/* Hotel Zone summary compilation */}
      <div className="mb-10 page-break-inside-avoid" id="print-zones-summary">
        <h2 className="text-lg font-bold text-blue-900 mb-2 uppercase border-b border-gray-200 pb-1">2. DISTRIBUCIÓN DE ZONAS HOTELERAS</h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          {ZONES.map((zone) => (
            <div key={zone.id} className="border border-gray-200 p-3 rounded-lg" id={`print-zone-${zone.id}`}>
              <h3 className="font-bold text-gray-800">{zone.name}</h3>
              <p className="text-[11px] text-gray-500 mb-1">Distancia: {zone.distance} | Tiempo: {zone.time}</p>
              <p className="text-[11px] text-gray-600 font-medium"><strong>Hoteles representativos:</strong> {zone.hotels.join(', ')}</p>
              <p className="text-[10px] text-gray-500 mt-1 italic"><strong>Tip de Venta:</strong> {zone.commercialTips[0]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-break-before" />

      {/* Fully detailed excursions prints */}
      <div id="print-excursions-catalog">
        <h2 className="text-lg font-bold text-blue-900 mb-6 uppercase border-b-2 border-blue-900 pb-1">3. FICHA DETALLADA DE EXCURSIONES & EXPERIENCIAS</h2>
        <div className="space-y-8">
          {EXCURSIONS.map((exc) => (
            <div key={exc.id} className="border-b border-gray-200 pb-6 page-break-inside-avoid" id={`print-exc-${exc.id}`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[9px] bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    {exc.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mt-1">{exc.title}</h3>
                </div>
                <div className="text-right text-xs">
                  <p className="font-bold text-blue-900">Salidas: {exc.days}</p>
                  <p className="text-gray-500">{exc.schedule.split(' | ')[1] || exc.schedule}</p>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                {exc.description}
              </p>

              <div className="grid grid-cols-2 gap-4 text-[11px]" id={`print-exc-specs-${exc.id}`}>
                <div className="bg-gray-50 p-2.5 rounded-lg">
                  <strong className="text-gray-700 uppercase block mb-1">Highlights Destacados:</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-gray-600">
                    {exc.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-blue-50 p-2.5 rounded-lg">
                  <strong className="text-blue-900 uppercase block mb-1">Estrategia de Ventas (Grupo Summa):</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-gray-600">
                    {exc.tips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {exc.additionalInfo.length > 0 && (
                <div className="mt-2.5 text-[10px] text-gray-500 italic">
                  <strong>Información adicional obligatoria:</strong> {exc.additionalInfo.join(' • ')}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Corporate print contact closing footer page */}
      <div className="mt-12 pt-8 border-t-2 border-gray-300 text-center text-xs text-gray-400 page-break-inside-avoid" id="print-closing-contact">
        <p className="font-bold text-gray-700">GRUPO SUMMA — VENTA EXCLUSIVA PARA AGENCIAS DE VIAJES</p>
        <p className="text-[10px] mt-1">Dirección: Villegas 222, Bariloche, Argentina • Teléfono: +54 9 2944 16-1669 • Email: ventas@gruposumma.com • Instagram: @gruposumma</p>
        <p className="text-[9px] mt-2">© 2026 Grupo Summa. No se permite la reproducción total o parcial sin consentimiento previo por escrito.</p>
      </div>
    </div>
  );
}

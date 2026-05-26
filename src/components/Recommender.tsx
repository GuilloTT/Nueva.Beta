import { useState } from 'react';
import { RECOMMENDATIONS, EXCURSIONS } from '../data';
import { RecommendationProfile, Excursion } from '../types';
import { Users, Heart, Zap, Sparkles, Send, MapPin, Clock, BadgeCheck } from 'lucide-react';

interface RecommenderProps {
  onNavigateToExcursion: (excursionId: string) => void;
}

export default function Recommender({ onNavigateToExcursion }: RecommenderProps) {
  const [selectedProfileId, setSelectedProfileId] = useState<string>('familias');

  const selectedProfile: RecommendationProfile =
    RECOMMENDATIONS.find((r) => r.id === selectedProfileId) || RECOMMENDATIONS[0];

  const recommendedExcursions: Excursion[] = EXCURSIONS.filter((exc) =>
    selectedProfile.excursionIds.includes(exc.id)
  );

  const getProfileIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'Heart':
        return <Heart className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4 md:p-6 text-text-main" id="recommender-container">
      {/* Profiler Sidebar Selector */}
      <div className="w-full md:w-[250px] flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible no-print pb-2 md:pb-0" id="recommender-sidebar">
        {RECOMMENDATIONS.map((profile) => {
          const isSelected = selectedProfileId === profile.id;
          return (
            <button
              key={profile.id}
              id={`profile-btn-${profile.id}`}
              onClick={() => setSelectedProfileId(profile.id)}
              className={`flex-shrink-0 md:flex-shrink flex items-center gap-3 px-4 py-3 rounded-2xl border text-left transition-all w-[180px] md:w-full select-none ${
                isSelected
                  ? 'bg-brand-ice/25 border-brand-ice text-brand-ice shadow-lg border-glow-ice'
                  : 'bg-bg-card/45 hover:bg-bg-card border-brand-ice/10 hover:border-brand-ice/30 text-text-muted hover:text-text-main'
              }`}
            >
              <div className={`p-2 rounded-xl flex items-center justify-center ${
                isSelected ? 'bg-brand-ice/20 text-brand-ice' : 'bg-bg-deep/60 text-text-muted'
              }`}>
                {getProfileIcon(profile.icon)}
              </div>
              <div>
                <h4 className="font-display font-bold text-xs leading-none uppercase mb-1 tracking-wider">
                  {profile.title}
                </h4>
                <p className="text-[9px] line-clamp-1 opacity-70">
                  {profile.id === 'familias' ? 'Grupo familiar' : profile.id === 'parejas' ? 'Viaje de a dos' : profile.id === 'jovenes' ? 'Acción extrema' : 'Relajado contemplativo'}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Profiler Details card */}
      <div className="flex-1 flex flex-col gap-5 justify-between" id="recommender-data-panel">
        <div className="glass p-5 md:p-6 rounded-3xl border border-brand-ice/15 shadow-xl flex-1 flex flex-col justify-between" id="pitch-glass-box">
          <div className="flex flex-col gap-4">
            <div className="border-b border-brand-ice/10 pb-3 flex items-center gap-3">
              <div className="p-2 bg-brand-fuchsia/10 border border-brand-fuchsia/20 rounded-xl text-brand-fuchsia">
                {getProfileIcon(selectedProfile.icon)}
              </div>
              <div>
                <span className="text-[10px] text-brand-fuchsia font-display font-semibold tracking-widest uppercase">
                  PERFIL DE CLIENTE RECOMENDADO
                </span>
                <h3 className="text-lg md:text-xl font-display font-extrabold text-text-main glow-ice uppercase">
                  {selectedProfile.title}
                </h3>
              </div>
            </div>

            {/* Sales script display */}
            <div className="bg-bg-deep/60 p-4 rounded-2xl border border-brand-ice/5 flex items-start gap-3">
              <div className="p-1.5 bg-brand-ice/10 rounded-lg text-brand-ice flex-shrink-0 mt-0.5" id="pitch-speech-balloon">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[9px] text-brand-ice font-display font-black tracking-widest block mb-0.5 uppercase">
                  Argumento de Venta Inteligente (Pitch):
                </span>
                <p className="text-xs text-text-muted leading-relaxed font-sans italic">
                  "{selectedProfile.salesPitch}"
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-brand-ice/5 text-[10px] text-text-muted flex justify-between items-center">
            <span>Segmentación Avanzada</span>
            <span className="font-mono text-brand-ice">GRUPO SUMMA CAPACITACIONES</span>
          </div>
        </div>

        {/* Recommended Excursions Quick shortcuts */}
        <div id="recommender-shortcuts-block">
          <h4 className="text-xs text-brand-ice font-display font-extrabold tracking-widest uppercase mb-3 flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-brand-ice" /> EXCURSIONES PREMIUM PROPUESTAS:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" id="recommended-excursions-grid">
            {recommendedExcursions.map((exc) => (
              <div
                key={exc.id}
                id={`recommended-card-${exc.id}`}
                onClick={() => onNavigateToExcursion(exc.id)}
                className="group relative cursor-pointer glass rounded-2xl overflow-hidden border border-brand-ice/10 hover:border-brand-fuchsia/40 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg [content-visibility:auto]"
              >
                {/* Thin top indicator line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-ice to-brand-fuchsia" />

                {/* Excursion Miniature crop */}
                <div className="h-20 w-full relative overflow-hidden">
                  <img
                    src={exc.image}
                    alt={exc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/90 via-bg-deep/40 to-transparent" />
                </div>

                {/* Card Title Content */}
                <div className="p-3">
                  <h5 className="font-display font-bold text-xs text-text-main group-hover:text-brand-fuchsia line-clamp-1 transition-all mb-1">
                    {exc.title.split(' (')[0]}
                  </h5>
                  <div className="flex flex-col gap-1 text-[9px] text-text-muted">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-brand-ice" />
                      <span>{exc.category}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5 text-brand-fuchsia" />
                      <span className="line-clamp-1">{exc.schedule.split(' | ')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

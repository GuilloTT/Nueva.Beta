export interface Excursion {
  id: string;
  title: string;
  category: 'Terrestre' | 'Navegación' | 'Nieve' | 'Aventura' | 'Nocturna Premium' | 'Estepa';
  image: string;
  description: string;
  schedule: string;
  days: string;
  highlights: string[];
  tips: string[];
  additionalInfo: string[];
  icon: string;
}

export interface Zone {
  id: string;
  name: string;
  hotels: string[];
  commercialTips: string[];
  distance: string;
  time: string;
  coordinates: { x: number; y: number }; // Percentage coordinate on map
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface RecommendationProfile {
  id: string;
  title: string;
  description: string;
  icon: string;
  excursionIds: string[];
  salesPitch: string;
}

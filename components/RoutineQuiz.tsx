'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Droplets, 
  Wind, 
  Layers, 
  Shield, 
  Target, 
  Sun, 
  Flame, 
  Waves, 
  Tag, 
  Zap, 
  Compass, 
  Check, 
  RotateCcw,
  Sliders,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { QuizAnswers, RoutineRecommendation, generateRoutine } from '@/lib/routineEngine';
import RoutineResult from './RoutineResult';
import { useRoutineAnalytics } from '@/lib/hooks/useRoutineAnalytics';
import { useGlobalization } from './GlobalizationContext';
import { useSearchParams } from 'next/navigation';

interface AnswerOption {
  id: string;
  label: string;
  badge: string;
  description: string;
  iconName: string;
}

interface StepConfig {
  id: keyof QuizAnswers | string;
  stepNumber: string;
  badge: string;
  question: string;
  subtitle: string;
  answers: AnswerOption[];
}

const QUIZ_STEPS: StepConfig[] = [
  {
    id: 'skinType',
    stepNumber: '01',
    badge: 'Skin Barrier Profile',
    question: "What's your primary skin type?",
    subtitle: 'This dictates which active concentrations, delivery vehicles, and hydration textures will nourish without clogging or stinging.',
    answers: [
      {
        id: 'oily',
        label: 'Oily',
        badge: 'High Sebum',
        iconName: 'droplets',
        description: 'Midday shine across face, visible pores, prone to blackheads and congestion.',
      },
      {
        id: 'dry',
        label: 'Dry',
        badge: 'Lipid Deficit',
        iconName: 'wind',
        description: 'Persistent tightness after washing, flaking around nose or brows, rough texture.',
      },
      {
        id: 'combination',
        label: 'Combination',
        badge: 'Dual Zone',
        iconName: 'layers',
        description: 'Oilier T-zone (forehead, nose, chin) with normal-to-dry or tight cheeks.',
      },
      {
        id: 'sensitive',
        label: 'Sensitive & Reactive',
        badge: 'Delicate Barrier',
        iconName: 'shield',
        description: 'Prone to burning, stinging under tap water, redness, easily triggered by fragrance.',
      },
    ],
  },
  {
    id: 'mainConcern',
    stepNumber: '02',
    badge: 'Active Ingredient Target',
    question: "What are your skin concerns?",
    subtitle: "Select up to 2 concerns (e.g. Dullness + Dehydration). We calibrate an exact 4-step ritual without formulation conflicts.",
    answers: [
      {
        id: 'acne',
        label: 'Acne & Active Blemishes',
        badge: 'BHA & Sebum Control',
        iconName: 'target',
        description: 'Active whiteheads, inflammatory pimples, hormonal breakouts, and clogged pores.',
      },
      {
        id: 'pigmentation',
        label: 'Dark Spots & Pigmentation',
        badge: 'Melanin Inhibition',
        iconName: 'sun',
        description: 'Stubborn sun spots, melasma, post-acne marks (PIH), and uneven skin tone.',
      },
      {
        id: 'dullness',
        label: 'Dullness & Lack of Radiance',
        badge: 'Cellular Turnover',
        iconName: 'flame',
        description: 'Fatigued appearance, dead surface accumulation, looking for lit-from-within glow.',
      },
      {
        id: 'dehydration',
        label: 'Dehydration & Water Loss',
        badge: 'Barrier Repair',
        iconName: 'waves',
        description: 'Cracking moisture mantle, parched feeling despite regular moisturising.',
      },
    ],
  },
  {
    id: 'budget',
    stepNumber: '03',
    badge: 'Formulation Tier',
    question: "What's your preferred budget per product?",
    subtitle: "We've curated verified clinical performers, pharmacy gems, and Korean cult holy grails across all price tiers.",
    answers: [
      {
        id: 'under_500',
        label: 'Under ₹500 / product',
        badge: 'Pharmacy & Drugstore',
        iconName: 'tag',
        description: 'Smart essential formulations with proven actives (Simple, Sebamed, CeraVe, The Derma Co).',
      },
      {
        id: 'under_1000',
        label: 'Under ₹1,000 / product',
        badge: 'Clinical Favorite',
        iconName: 'zap',
        description: 'Cult clinical actives & derm brands (The Ordinary, La Roche-Posay, Minimalist, Formularx).',
      },
      {
        id: 'under_2000',
        label: 'Under ₹2,000 / product',
        badge: 'Luxury & K-Beauty',
        iconName: 'compass',
        description: 'Top-tier Korean glass-skin & luxury derm formulas (COSRX Snail, SKIN1004, Cetaphil).',
      },
    ],
  },
];

const CLIMATE_PRESETS = [
  { city: "New York (Temperate)", temp: 22, humidity: 55, label: "New York", countryCode: "US" },
  { city: "London (Cool/Damp)", temp: 14, humidity: 78, label: "London", countryCode: "GB" },
  { city: "Sydney (Coastal UV)", temp: 23, humidity: 65, label: "Sydney", countryCode: "AU" },
  { city: "Mumbai (Summer/Monsoon)", temp: 38, humidity: 82, label: "Mumbai", countryCode: "IN" },
  { city: "Delhi (Winter)", temp: 12, humidity: 25, label: "Delhi", countryCode: "IN" },
];

function RenderQuizIcon({ name, isSelected }: { name: string; isSelected: boolean }) {
  const iconProps = {
    size: 20,
    strokeWidth: 2,
    color: isSelected ? '#ffffff' : '#9b7e6b',
  };

  switch (name) {
    case 'droplets':
      return <Droplets {...iconProps} />;
    case 'wind':
      return <Wind {...iconProps} />;
    case 'layers':
      return <Layers {...iconProps} />;
    case 'shield':
      return <Shield {...iconProps} />;
    case 'target':
      return <Target {...iconProps} />;
    case 'sun':
      return <Sun {...iconProps} />;
    case 'flame':
      return <Flame {...iconProps} />;
    case 'waves':
      return <Waves {...iconProps} />;
    case 'tag':
      return <Tag {...iconProps} />;
    case 'zap':
      return <Zap {...iconProps} />;
    case 'compass':
      return <Compass {...iconProps} />;
    default:
      return <Droplets {...iconProps} />;
  }
}

export default function RoutineQuiz() {
  const { trackQuizStart, trackQuizComplete } = useRoutineAnalytics();
  const { formatPrice } = useGlobalization();

  const [climate, setClimate] = useState<{ temp: number; humidity: number; city: string; countryCode?: string } | undefined>({
    temp: 38,
    humidity: 82,
    city: "Mumbai (Summer/Monsoon)",
    countryCode: "IN",
  });
  const [climateLoading, setClimateLoading] = useState(false);
  const [climateError, setClimateError] = useState(false);

  // Climate Customization States
  const [showClimateModal, setShowClimateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const detectClimate = () => {
    setClimateLoading(true);
    setClimateError(false);

    const fetchByIP = async () => {
      try {
        const geoRes = await fetch("https://ipapi.co/json/");
        if (!geoRes.ok) throw new Error("IP Geo fetch failed");
        const geoData = await geoRes.json();
        
        const city = geoData.city || "India";
        const lat = geoData.latitude;
        const lon = geoData.longitude;
        const countryCode = geoData.country_code;

        if (lat && lon) {
          await fetchWeather(lat, lon, `${city} (Synced)`, countryCode);
        } else {
          throw new Error("No lat/lon from IP");
        }
      } catch (err) {
        console.error("IP climate sync failed:", err);
        setClimateError(true);
        setClimateLoading(false);
      }
    };

    const fetchWeather = async (lat: number, lon: number, cityName: string, countryCode?: string) => {
      try {
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`
        );
        if (!weatherRes.ok) throw new Error("Weather fetch failed");
        const weatherData = await weatherRes.json();
        
        const temp = Math.round(weatherData.current.temperature_2m);
        const humidity = Math.round(weatherData.current.relative_humidity_2m);

        setClimate({
          temp,
          humidity,
          city: cityName,
          countryCode,
        });
      } catch (err) {
        console.error("Weather fetch failed:", err);
        setClimateError(true);
      } finally {
        setClimateLoading(false);
      }
    };

    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          try {
            const revRes = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
            );
            if (!revRes.ok) throw new Error("Reverse geocode failed");
            const revData = await revRes.json();
            const city = revData.city || revData.locality || revData.principalSubdivision || "Your Location";
            const countryCode = revData.countryCode;
            await fetchWeather(lat, lon, `${city} (GPS)`, countryCode);
          } catch (err) {
            console.warn("Reverse geocode failed, using default coordinate tag:", err);
            await fetchWeather(lat, lon, "Your Location (GPS)");
          }
        },
        (error) => {
          console.log("GPS access denied or failed, falling back to IP:", error.message);
          fetchByIP();
        },
        { timeout: 5000, enableHighAccuracy: false }
      );
    } else {
      fetchByIP();
    }
  };

  const searchParams = useSearchParams();

  useEffect(() => {
    trackQuizStart();
    detectClimate();
    // Pre-select concern from URL param (?concern=acne etc.)
    const urlConcern = searchParams.get('concern');
    if (urlConcern) {
      const concernMap: Record<string, string> = {
        acne: 'acne',
        pigmentation: 'pigmentation',
        dullness: 'dullness',
        dehydration: 'dehydration',
        dryness: 'dehydration',
        oily: 'acne',
      };
      const mapped = concernMap[urlConcern.toLowerCase()];
      if (mapped) {
        setAnswers(prev => ({ ...prev, mainConcern: mapped as QuizAnswers['mainConcern'] }));
        setCurrentStep(1);
      }
    }
  }, []);

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [showResult, setShowResult] = useState(false);
  const [routine, setRoutine] = useState<RoutineRecommendation | null>(null);

  const step = QUIZ_STEPS[currentStep];
  const selectedAnswer = answers[step.id as keyof QuizAnswers];
  const isAnswered = step.id === 'mainConcern' ? !!answers.mainConcern : !!selectedAnswer;
  const isLastStep = currentStep === QUIZ_STEPS.length - 1;

  const handleSelectAnswer = (answerId: string) => {
    if (step.id === 'mainConcern') {
      if (answers.mainConcern === answerId) {
        if (answers.secondaryConcern) {
          setAnswers({
            ...answers,
            mainConcern: answers.secondaryConcern,
            secondaryConcern: undefined,
          });
        } else {
          setAnswers({
            ...answers,
            mainConcern: undefined,
            secondaryConcern: undefined,
          });
        }
      } else if (answers.secondaryConcern === answerId) {
        setAnswers({
          ...answers,
          secondaryConcern: undefined,
        });
      } else {
        if (!answers.mainConcern) {
          setAnswers({
            ...answers,
            mainConcern: answerId,
          });
        } else if (!answers.secondaryConcern) {
          setAnswers({
            ...answers,
            secondaryConcern: answerId,
          });
        } else {
          setAnswers({
            ...answers,
            secondaryConcern: answerId,
          });
        }
      }
      return;
    }

    setAnswers({
      ...answers,
      [step.id]: answerId,
    });
  };

  const handleClimateChange = (newClimate: { temp: number; humidity: number; city: string } | undefined) => {
    setClimate(newClimate);
    if (answers.skinType && answers.mainConcern && answers.budget) {
      const generatedRoutine = generateRoutine(answers as QuizAnswers, newClimate);
      setRoutine(generatedRoutine);
    }
  };

  const handleSearchCity = async (query: string) => {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
      if (!res.ok) throw new Error("Geocoding search failed");
      const data = await res.json();
      setSearchResults(data.results || []);
    } catch (err) {
      console.error("City search failed:", err);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectSearchResult = async (result: any) => {
    setClimateLoading(true);
    setShowClimateModal(false);
    setSearchQuery('');
    setSearchResults([]);
    try {
      const { latitude, longitude, name, admin1, country, country_code } = result;
      const cityName = `${name}${admin1 ? `, ${admin1}` : ''}${country ? `, ${country}` : ''}`;
      const countryCode = country_code || (country === 'India' ? 'IN' : undefined);
      
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`
      );
      if (!weatherRes.ok) throw new Error("Weather fetch failed");
      const weatherData = await weatherRes.json();
      
      const temp = Math.round(weatherData.current.temperature_2m);
      const humidity = Math.round(weatherData.current.relative_humidity_2m);

      const newClimate = {
        temp,
        humidity,
        city: cityName,
        countryCode,
      };
      setClimate(newClimate);
      if (answers.skinType && answers.mainConcern && answers.budget) {
        const generatedRoutine = generateRoutine(answers as QuizAnswers, newClimate);
        setRoutine(generatedRoutine);
      }
    } catch (err) {
      console.error("Select city failed:", err);
      setClimateError(true);
    } finally {
      setClimateLoading(false);
    }
  };

  const handleSelectPreset = (preset: { city: string; temp: number; humidity: number }) => {
    const newClimate = {
      city: preset.city,
      temp: preset.temp,
      humidity: preset.humidity,
    };
    setClimate(newClimate);
    if (answers.skinType && answers.mainConcern && answers.budget) {
      const generatedRoutine = generateRoutine(answers as QuizAnswers, newClimate);
      setRoutine(generatedRoutine);
    }
    setShowClimateModal(false);
  };

  const middleSectionRef = useRef<HTMLDivElement>(null);

  const scrollToMiddle = () => {
    if (typeof window !== 'undefined' && middleSectionRef.current) {
      middleSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNext = () => {
    if (!isAnswered) return;

    if (isLastStep) {
      const completeAnswers = answers as QuizAnswers;
      const generatedRoutine = generateRoutine(completeAnswers, climate);
      setRoutine(generatedRoutine);
      trackQuizComplete(completeAnswers);
      setShowResult(true);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    } else {
      setCurrentStep(currentStep + 1);
      setTimeout(scrollToMiddle, 40);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setTimeout(scrollToMiddle, 40);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
    setRoutine(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  };

  if (showResult && routine) {
    return (
      <RoutineResult
        routine={routine}
        onRestart={handleRestart}
        climate={climate}
        onClimateChange={handleClimateChange}
      />
    );
  }

  return (
    <div className="rq-container">
      <style>{`
        .rq-container {
          min-height: 100vh;
          background: radial-gradient(circle at 50% 0%, #faf6f0 0%, #f4eee6 50%, #eee6db 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 28px 20px 48px;
          transition: background 0.3s;
        }
        .rq-title { color: #111111; }
        .rq-title em { color: #9b7e6b; }
        .rq-subtitle { color: #6b635c; }
        
        .rq-brand-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 14px;
          background: #ffffff;
          border: 1px solid #e6ded3;
          border-radius: 9999px;
          fontSize: 10px;
          letterSpacing: 0.2em;
          textTransform: uppercase;
          color: #8c705f;
          fontFamily: var(--font-mono, monospace);
          fontWeight: 600;
          boxShadow: 0 2px 8px rgba(155, 126, 107, 0.06);
        }

        .rq-festive-alert {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fef7ec;
          border: 1px solid #fae6c6;
          padding: 6px 14px;
          border-radius: 10px;
          font-size: 11px;
          color: #8a5b18;
          line-height: 1.4;
          max-width: 560px;
          text-align: left;
        }

        .rq-climate-synced-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 5px 14px;
          background: #edf7f0;
          border: 1px solid #ccead4;
          border-radius: 20px;
          font-size: 10.5px;
          color: #2d7a4f;
          font-family: var(--font-mono, monospace);
          font-weight: 500;
          box-shadow: 0 2px 8px rgba(45, 122, 79, 0.05);
          cursor: pointer;
        }

        .rq-card { 
          background: #ffffff; 
          border: 1px solid #e8e0d5; 
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(155, 126, 107, 0.08);
          transition: background 0.3s, border-color 0.3s;
        }

        .rq-card-question {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(24px, 5vw, 30px);
          font-weight: 400;
          color: #111111;
          margin: 0 0 10px;
          line-height: 1.25;
        }

        .rq-card-subtitle {
          font-size: 13.5px;
          color: #7a7067;
          margin: 0 0 28px;
          line-height: 1.6;
        }

        .rq-option-btn {
          border: 1.5px solid #ede5da;
          background: #ffffff;
          color: #111111;
          transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 14px;
          padding: 16px 18px;
          text-align: left;
          cursor: pointer;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          position: relative;
        }
        .rq-option-btn:hover {
          border-color: #9b7e6b;
          background: #faf8f5;
          transform: translateY(-1.5px);
          box-shadow: 0 4px 16px rgba(155, 126, 107, 0.1);
        }
        .rq-option-btn.active {
          border-color: #111111 !important;
          background: #faf8f5 !important;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08) !important;
        }

        .rq-option-label {
          font-size: 15px;
          font-weight: 600;
          color: #111111;
          transition: color 0.2s;
        }
        .rq-option-btn.active .rq-option-label {
          color: #111111;
        }

        .rq-option-badge {
          font-size: 10px;
          font-family: var(--font-mono, monospace);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 6px;
          background: #f2ebe2;
          color: #7d6d60;
          font-weight: 600;
          max-width: 100%;
          border: 1px solid transparent;
        }
        .rq-option-btn.active .rq-option-badge {
          background: #111111;
          color: #ffffff;
        }

        .rq-option-desc {
          font-size: 12.5px;
          margin: 0;
          color: #756c64;
          line-height: 1.5;
        }
        .rq-option-btn.active .rq-option-desc {
          color: #4b433c;
        }

        .rq-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #fbf8f4;
          border: 1px solid #eee5da;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
        }
        .rq-option-btn.active .rq-icon-box {
          background: #111111;
          border-color: #111111;
        }

        .rq-concern-order-badge {
          display: inline-flex;
          align-items: center;
          font-size: 10px;
          font-family: var(--font-mono, monospace);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 2px 7px;
          border-radius: 9999px;
          background: #111111;
          color: #ffffff;
          font-weight: 700;
        }
        .rq-concern-order-badge-secondary {
          background: #0284c7;
          color: #ffffff;
        }
        html.dark .rq-concern-order-badge, .dark .rq-concern-order-badge {
          background: #fc2779 !important;
          color: #ffffff !important;
        }
        html.dark .rq-concern-order-badge-secondary, .dark .rq-concern-order-badge-secondary {
          background: #38bdf8 !important;
          color: #0f172a !important;
        }

        .rq-check-circle {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1.5px solid #d6cdc3;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 4px;
          transition: all 0.2s;
        }
        .rq-option-btn.active .rq-check-circle {
          background: #111111;
          border-color: #111111;
          color: #ffffff;
        }

        .rq-back-btn {
          background: transparent;
          border: 1.5px solid #e5dcce;
          color: #4a433d;
          border-radius: 12px;
          padding: 12px 20px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .rq-back-btn:hover:not(:disabled) {
          border-color: #111;
          color: #111;
          background: #fff;
        }
        .rq-back-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        .rq-next-btn {
          background: #111111;
          border: 1.5px solid #111111;
          color: #ffffff;
          border-radius: 12px;
          padding: 12px 26px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.15);
        }
        .rq-next-btn:hover:not(:disabled) {
          background: #333333;
          border-color: #333333;
          transform: translateY(-1px);
        }
        .rq-next-btn:disabled {
          background: #e2dbd1;
          border-color: #e2dbd1;
          color: #8c837a;
          box-shadow: none;
          cursor: not-allowed;
        }

        /* ── DARK MODE EXPLICIT RULES ── */
        html.dark .rq-container, .dark .rq-container {
          background: radial-gradient(circle at 50% 0%, #171413 0%, #0f0e0d 100%) !important;
        }
        html.dark .rq-brand-pill, .dark .rq-brand-pill {
          background: #181615 !important;
          border-color: rgba(255, 255, 255, 0.12) !important;
          color: #e6dcd2 !important;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3) !important;
        }
        html.dark .rq-title, .dark .rq-title { color: #f6f3ee !important; }
        html.dark .rq-title em, .dark .rq-title em { color: #fda4af !important; }
        html.dark .rq-subtitle, .dark .rq-subtitle { color: #aba49d !important; }
        
        html.dark .rq-festive-alert, .dark .rq-festive-alert {
          background: rgba(245, 158, 11, 0.12) !important;
          border-color: rgba(245, 158, 11, 0.3) !important;
          color: #fcd34d !important;
        }
        html.dark .rq-climate-synced-pill, .dark .rq-climate-synced-pill {
          background: rgba(16, 185, 129, 0.12) !important;
          border-color: rgba(16, 185, 129, 0.25) !important;
          color: #34d399 !important;
        }

        html.dark .rq-step-meta-num { color: #f6f3ee !important; }
        html.dark .rq-step-meta-badge { color: #aba49d !important; }
        html.dark .rq-progress-track { background: rgba(255, 255, 255, 0.1) !important; }

        html.dark .rq-card, .dark .rq-card {
          background: #181615 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5) !important;
        }
        html.dark .rq-card-question, .dark .rq-card-question { color: #f6f3ee !important; }
        html.dark .rq-card-subtitle, .dark .rq-card-subtitle { color: #aba49d !important; }

        html.dark .rq-option-btn, .dark .rq-option-btn {
          background: #1f1c1a !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
          color: #f6f3ee !important;
        }
        html.dark .rq-option-btn:hover, .dark .rq-option-btn:hover {
          background: #262220 !important;
          border-color: rgba(252, 39, 121, 0.45) !important;
        }
        html.dark .rq-option-btn.active, .dark .rq-option-btn.active {
          border-color: #fc2779 !important;
          background: rgba(252, 39, 121, 0.12) !important;
          box-shadow: 0 0 24px rgba(252, 39, 121, 0.2) !important;
        }
        html.dark .rq-option-label, .dark .rq-option-label {
          color: #f8fafc !important;
        }
        html.dark .rq-option-btn.active .rq-option-label, .dark .rq-option-btn.active .rq-option-label {
          color: #ffffff !important;
        }
        html.dark .rq-option-badge, .dark .rq-option-badge {
          background: #1e293b !important;
          border-color: #334155 !important;
          color: #cbd5e1 !important;
        }
        html.dark .rq-option-btn.active .rq-option-badge, .dark .rq-option-btn.active .rq-option-badge {
          background: #fc2779 !important;
          border-color: #fc2779 !important;
          color: #ffffff !important;
        }
        html.dark .rq-option-desc, .dark .rq-option-desc {
          color: #94a3b8 !important;
        }
        html.dark .rq-option-btn.active .rq-option-desc, .dark .rq-option-btn.active .rq-option-desc {
          color: #e2e8f0 !important;
        }

        html.dark .rq-icon-box, .dark .rq-icon-box {
          background: #1a2332 !important;
          border-color: #2a374c !important;
        }
        html.dark .rq-option-btn.active .rq-icon-box {
          background: #fc2779 !important;
          border-color: #fc2779 !important;
        }
        html.dark .rq-check-circle, .dark .rq-check-circle {
          border-color: #334155 !important;
        }
        html.dark .rq-option-btn.active .rq-check-circle {
          background: #fc2779 !important;
          border-color: #fc2779 !important;
          color: #ffffff !important;
        }

        html.dark .rq-back-btn, .dark .rq-back-btn {
          background: #141c2a !important;
          border-color: #263348 !important;
          color: #cbd5e1 !important;
        }
        html.dark .rq-back-btn:hover:not(:disabled), .dark .rq-back-btn:hover:not(:disabled) {
          border-color: #fc2779 !important;
          color: #ffffff !important;
        }
        html.dark .rq-next-btn, .dark .rq-next-btn {
          background: #fc2779 !important;
          border-color: #fc2779 !important;
          color: #ffffff !important;
          box-shadow: 0 4px 18px rgba(252, 39, 121, 0.4) !important;
        }
        html.dark .rq-next-btn:hover:not(:disabled), .dark .rq-next-btn:hover:not(:disabled) {
          background: #e01e69 !important;
        }
        html.dark .rq-next-btn:disabled, .dark .rq-next-btn:disabled {
          background: #1e2634 !important;
          border-color: #1e2634 !important;
          color: #475569 !important;
          box-shadow: none !important;
        }
        html.dark .rq-modal-content, .dark .rq-modal-content {
          background: #101622 !important;
          border: 1px solid #1e293b !important;
          color: #f8fafc !important;
        }
        html.dark .rq-modal-content input, .dark .rq-modal-content input {
          background: #141c2a !important;
          border-color: #263348 !important;
          color: #ffffff !important;
        }
        html.dark .rq-preset-btn, .dark .rq-preset-btn {
          background: #141c2a !important;
          border-color: #263348 !important;
          color: #cbd5e1 !important;
        }
        html.dark .rq-preset-btn:hover, .dark .rq-preset-btn:hover {
          border-color: #fc2779 !important;
          color: #ffffff !important;
        }

        @media (max-width: 640px) {
          .rq-container { padding: 24px 14px 44px; }
          .rq-card { padding: 24px 16px !important; }
          .rq-option-btn { padding: 13px 13px; gap: 12px; }
          .rq-icon-box { width: 38px; height: 38px; }
        }
      `}</style>

      <div style={{ width: '100%', maxWidth: '680px' }}>
        
        {/* Top Header */}
        <div style={{ textAlign: 'center', marginBottom: currentStep === 0 ? '24px' : '14px', transition: 'all 0.3s' }}>
          <div className="rq-brand-pill" style={{ marginBottom: currentStep === 0 ? '10px' : '6px' }}>
            <Compass size={11} color="currentColor" />
            Mirha & Co. · Routine Builder
          </div>

          <h1
            className="rq-title"
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: currentStep === 0 ? 'clamp(26px, 4.5vw, 36px)' : 'clamp(20px, 3.5vw, 26px)',
              fontWeight: 400,
              margin: currentStep === 0 ? '0 0 8px' : '0 0 4px',
              lineHeight: 1.15,
            }}
          >
            Your Personalized{' '}
            <em>4-Step Routine</em>
          </h1>

          {currentStep === 0 && (
            <p
              className="rq-subtitle"
              style={{
                fontSize: '13.5px',
                lineHeight: 1.55,
                margin: '0 auto 14px',
                maxWidth: '520px',
              }}
            >
              Answer 3 quick questions. We calibrate your answers against local city climate, humidity, and water hardness.
            </p>
          )}

          {currentStep === 0 && (
            <div className="rq-festive-alert" style={{ marginBottom: '12px' }}>
              <Calendar size={13} style={{ flexShrink: 0, color: 'currentColor' }} />
              <span>
                <strong>Festive Skin Reset:</strong> Weather shifts &amp; festive air affect barrier lipids. Your routine is automatically calibrated.
              </span>
            </div>
          )}

          {/* Climate Sync Pill */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {climateLoading ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  background: 'var(--dash-surface, #ffffff)',
                  border: '1px solid var(--dash-border, #ede8e0)',
                  borderRadius: '20px',
                  fontSize: '10.5px',
                  color: 'var(--dash-muted, #9b7e6b)',
                  fontFamily: 'var(--font-mono, monospace)',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '6px',
                    height: '6px',
                    background: '#9b7e6b',
                    borderRadius: '50%',
                    opacity: 0.6,
                  }}
                />
                Syncing local climate...
              </div>
            ) : climateError ? (
              <div
                onClick={() => setShowClimateModal(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  background: 'var(--dash-surface, #faf8f5)',
                  border: '1px solid var(--dash-border, #ede8e0)',
                  borderRadius: '20px',
                  fontSize: '10.5px',
                  color: 'var(--dash-muted, #888)',
                  fontFamily: 'var(--font-mono, monospace)',
                  cursor: 'pointer',
                }}
              >
                Climate: Mumbai Default — 38°C, 82% RH
                <span style={{ fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.5, marginLeft: '6px' }}>edit</span>
              </div>
            ) : climate ? (
              <div
                onClick={() => setShowClimateModal(true)}
                className="rq-climate-synced-pill"
              >
                <span style={{ display: 'inline-block', width: '6px', height: '6px', background: '#22c55e', borderRadius: '50%', flexShrink: 0 }} />
                Climate Synced: {climate.city} — {climate.temp}°C, {climate.humidity}% RH
                <span style={{ fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.7, marginLeft: '6px' }}>edit</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Middle Section: Progress Bar + Question Card + Navigation */}
        <div ref={middleSectionRef} style={{ scrollMarginTop: '60px' }}>
          {/* Step Progress Header */}
        <div style={{ marginBottom: '24px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                className="rq-step-meta-num"
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#9b7e6b',
                  letterSpacing: '0.1em',
                }}
              >
                STEP {currentStep + 1} OF {QUIZ_STEPS.length}
              </span>
              <span style={{ color: '#d0c6b8' }}>·</span>
              <span
                className="rq-step-meta-badge"
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#6e655d',
                }}
              >
                {step.badge}
              </span>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '11px',
                color: '#999',
                letterSpacing: '0.05em',
              }}
            >
              {Math.round(((currentStep + 1) / QUIZ_STEPS.length) * 100)}%
            </span>
          </div>

          {/* Progress Bar Track */}
          <div
            className="rq-progress-track"
            style={{
              height: '4px',
              background: '#e9e1d6',
              borderRadius: '9999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #9b7e6b 0%, #fc2779 100%)',
                width: `${((currentStep + 1) / QUIZ_STEPS.length) * 100}%`,
                transition: 'width 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                borderRadius: '9999px',
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div
          className="rq-card"
          style={{
            padding: '42px 36px',
            marginBottom: '32px',
          }}
        >
          {/* Question Title */}
          <h2 className="rq-card-question">
            {step.question}
          </h2>

          <p className="rq-card-subtitle">
            {step.subtitle}
          </p>

          {/* Answer Option Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {step.answers.map((answer) => {
              const isPrimary = step.id === 'mainConcern' && answers.mainConcern === answer.id;
              const isSecondary = step.id === 'mainConcern' && answers.secondaryConcern === answer.id;
              const isSelected = step.id === 'mainConcern' ? (isPrimary || isSecondary) : selectedAnswer === answer.id;
              return (
                <button
                  key={answer.id}
                  onClick={() => handleSelectAnswer(answer.id)}
                  className={`rq-option-btn ${isSelected ? 'active' : ''}`}
                >
                  {/* Option Icon */}
                  <div className="rq-icon-box">
                    <RenderQuizIcon name={answer.iconName} isSelected={isSelected} />
                  </div>

                  {/* Option Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '6px 8px', marginBottom: '6px' }}>
                      <span className="rq-option-label" style={{ display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                        {answer.id === 'under_500'
                          ? `Under ${formatPrice(500)} / product`
                          : answer.id === 'under_1000'
                          ? `Under ${formatPrice(1000)} / product`
                          : answer.id === 'under_2000'
                          ? `Under ${formatPrice(2000)} / product`
                          : answer.label}
                        {isPrimary && (
                          <span className="rq-concern-order-badge">
                            {answers.secondaryConcern ? '1 · Primary' : 'Selected'}
                          </span>
                        )}
                        {isSecondary && (
                          <span className="rq-concern-order-badge rq-concern-order-badge-secondary">
                            2 · Secondary
                          </span>
                        )}
                      </span>
                      <span className="rq-option-badge">
                        {answer.badge}
                      </span>
                    </div>

                    <p className="rq-option-desc">
                      {answer.description}
                    </p>
                  </div>

                  {/* Selection Indicator */}
                  <div
                    className="rq-check-circle"
                    style={
                      step.id === 'mainConcern' && (isPrimary || isSecondary)
                        ? { fontFamily: 'var(--font-mono, monospace)', fontSize: '11px', fontWeight: 700 }
                        : undefined
                    }
                  >
                    {step.id === 'mainConcern' ? (
                      isPrimary ? (
                        answers.secondaryConcern ? '1' : <Check size={13} strokeWidth={3} />
                      ) : isSecondary ? (
                        '2'
                      ) : null
                    ) : (
                      isSelected && <Check size={13} strokeWidth={3} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '14px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="rq-back-btn"
          >
            <ChevronLeft size={16} />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className="rq-next-btn"
          >
            {isLastStep ? (
              <>
                Build My Routine
                <ArrowRight size={16} />
              </>
            ) : (
              <>
                Next Step
                <ChevronRight size={16} />
              </>
            )}
          </button>
        </div>
        </div>

      </div>

      {/* Climate Modal */}
      {showClimateModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            className="rq-modal-content"
            style={{
              width: '100%',
              maxWidth: '460px',
              borderRadius: '20px',
              padding: '28px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ margin: 0, fontFamily: "'DM Serif Display', serif", fontSize: '20px', fontWeight: 400 }}>
                  Adjust Climate Profile
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#888' }}>
                  Calibrate for your city's exact humidity and heat
                </p>
              </div>
              <button
                onClick={() => setShowClimateModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '20px',
                  color: '#999',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                ✕
              </button>
            </div>

            {/* Presets */}
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#9b7e6b', margin: '0 0 10px', fontFamily: 'var(--font-mono, monospace)', fontWeight: 600 }}>
              Quick Presets
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {CLIMATE_PRESETS.map((preset) => (
                <button
                  key={preset.city}
                  onClick={() => handleSelectPreset(preset)}
                  style={{
                    padding: '8px 14px',
                    fontSize: '11.5px',
                    border: '1px solid #ede8e0',
                    background: '#faf8f5',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono, monospace)',
                    color: '#444',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#111';
                    e.currentTarget.style.background = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#ede8e0';
                    e.currentTarget.style.background = '#faf8f5';
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Custom Search */}
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#9b7e6b', margin: '0 0 10px', fontFamily: 'var(--font-mono, monospace)', fontWeight: 600 }}>
              Search Any City Worldwide
            </p>
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchCity(e.target.value)}
                placeholder="Type city name (e.g. Mumbai, London, Dubai)..."
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1.5px solid #ede8e0',
                  borderRadius: '10px',
                  fontSize: '13px',
                  outline: 'none',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#111')}
                onBlur={(e) => (e.target.style.borderColor = '#ede8e0')}
              />
              {searching && (
                <div style={{ position: 'absolute', right: '12px', top: '12px', fontSize: '11px', color: '#999', fontFamily: 'var(--font-mono, monospace)' }}>
                  Searching...
                </div>
              )}
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  maxHeight: '180px',
                  overflowY: 'auto',
                  marginBottom: '20px',
                  border: '1px solid #ede8e0',
                  borderRadius: '10px',
                  padding: '6px',
                }}
              >
                {searchResults.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => handleSelectSearchResult(result)}
                    style={{
                      padding: '10px 12px',
                      background: 'none',
                      border: 'none',
                      borderRadius: '8px',
                      textAlign: 'left',
                      fontSize: '13px',
                      color: '#333',
                      cursor: 'pointer',
                      width: '100%',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#faf8f5')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                  >
                    <span style={{ fontWeight: 600 }}>{result.name}</span>
                    {result.admin1 && <span style={{ color: '#888', fontSize: '11px' }}>, {result.admin1}</span>}
                    {result.country && <span style={{ color: '#aaa', fontSize: '11px' }}> ({result.country})</span>}
                  </button>
                ))}
              </div>
            )}

            {/* Auto-detect button */}
            <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid #ede8e0', paddingTop: '18px' }}>
              <button
                onClick={() => {
                  detectClimate();
                  setShowClimateModal(false);
                }}
                style={{
                  flex: 1,
                  padding: '11px',
                  background: '#111',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono, monospace)',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#333')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#111')}
              >
                📡 Auto-Detect Location
              </button>
              <button
                onClick={() => setShowClimateModal(false)}
                style={{
                  padding: '11px 16px',
                  background: 'none',
                  border: '1px solid #ddd',
                  borderRadius: '10px',
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  color: '#666',
                  fontFamily: 'var(--font-mono, monospace)',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Heart, ChevronLeft, ChevronRight, Check } from 'lucide-react';

// Fallback demo slides, used only if no `slides` prop is passed in.
const defaultSlides = [
  {
    title: 'How commissions are calculated',
    subtitle: 'A 40-second walkthrough of the Diamond Agency payout logic.',
    duration: 42, // seconds
  },
  {
    title: 'How withdrawals work',
    subtitle: 'A quick look at request, approval, and payout timing.',
    duration: 35,
  },
  {
    title: 'Understanding your tier',
    subtitle: 'What changes as you move up each agency tier.',
    duration: 28,
  },
  {
    title: "Today's checklist",
    subtitle: 'Daily tasks that keep your agency status active.',
    duration: 20,
  },
];

const VideoTutorialCard = ({ onClose, slides = defaultSlides, onBuy }) => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [favorited, setFavorited] = useState(false);
  const intervalRef = useRef(null);

  const slide = slides[step];

  // Reset playback state whenever the slide changes
  useEffect(() => {
    setPlaying(false);
    setCompleted(false);
    setElapsed(0);
    clearInterval(intervalRef.current);
  }, [step]);

  useEffect(() => {
    if (playing && !completed) {
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => {
          const next = prev + 1;
          if (next >= slide.duration) {
            clearInterval(intervalRef.current);
            setPlaying(false);
            setCompleted(true);
            return slide.duration;
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, completed, slide.duration]);

  const handlePlayClick = () => {
    if (completed) return; // already watched — nothing to replay from this button
    setPlaying(true);
  };

  const handleReplay = () => {
    setCompleted(false);
    setElapsed(0);
    setPlaying(true);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const goPrev = () => setStep((s) => Math.max(0, s - 1));
  const goNext = () => setStep((s) => Math.min(slides.length - 1, s + 1));

  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
      <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-fuchsia-600 via-purple-600 to-violet-700">
        {/* Progress dots */}
        <div className="absolute top-0 left-0 right-0 flex gap-1.5 p-4 pt-5">
          {slides.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: i < step ? '100%' : i === step ? (completed ? '100%' : `${(elapsed / slide.duration) * 100}%`) : '0%' }}
              />
            </div>
          ))}
        </div>

        {/* Top-right controls: favorite + close */}
        <div className="absolute top-4 right-4 flex items-center gap-2 pt-2">
          <button
            onClick={() => setFavorited((f) => !f)}
            aria-pressed={favorited}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/35 flex items-center justify-center transition-colors"
          >
            <Heart
              size={17}
              className={favorited ? 'text-rose-400' : 'text-white'}
              fill={favorited ? 'currentColor' : 'none'}
            />
          </button>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/35 flex items-center justify-center transition-colors"
          >
            <X size={17} className="text-white" />
          </button>
        </div>

        {/* Body */}
        <div className="px-8 pt-24 pb-8 flex flex-col items-center text-center">
          <button
            onClick={completed ? handleReplay : handlePlayClick}
            className={`w-20 h-20 rounded-full flex items-center justify-center mb-7 transition-colors ${
              completed ? 'bg-emerald-400/90 hover:bg-emerald-400' : 'bg-white/20 hover:bg-white/30'
            }`}
            aria-label={completed ? 'Replay video' : playing ? 'Playing' : 'Play video'}
          >
            {completed ? (
              <Check size={30} className="text-white" strokeWidth={3} />
            ) : (
              <Play size={26} className="text-white ml-1" fill="white" />
            )}
          </button>

          <h2 className="text-white font-bold text-xl leading-snug mb-3">
            {slide.title}
          </h2>
          <p className="text-white/80 text-sm leading-relaxed mb-6 max-w-[260px]">
            {completed ? 'Ad completed ✓' : slide.subtitle}
          </p>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              completed ? 'bg-emerald-400/90 text-white' : 'bg-black/25 text-white/90'
            }`}
          >
            {completed ? 'Completed' : formatTime(playing ? slide.duration - elapsed : slide.duration)}
          </span>

          <button
            onClick={() => onBuy && onBuy(slide)}
            className="mt-5 w-full max-w-[240px] py-3 rounded-xl bg-white text-purple-700 font-bold text-sm hover:bg-white/90 transition-colors shadow-lg"
          >
            Buy Now
          </button>
        </div>

        {/* Prev / next */}
        <div className="flex items-center justify-between px-6 pb-6">
          <button
            onClick={goPrev}
            disabled={step === 0}
            className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/35 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={18} className="text-white" />
          </button>
          <button
            onClick={goNext}
            disabled={step === slides.length - 1}
            className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/35 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={18} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTutorialCard;
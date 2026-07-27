import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle } from 'lucide-react';

interface SuccessViewProps {
  userData: {
    name: string;
    company: string;
  };
}

export function SuccessView({ userData }: SuccessViewProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 45, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Fire confetti when component mounts
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FAA221', '#ffffff', '#4ade80']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FAA221', '#ffffff', '#4ade80']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Reservation Countdown Logic
    // Store end time in localStorage to persist across refreshes
    const STORAGE_KEY = 'ajobthing_reservation_end';
    let endTime = localStorage.getItem(STORAGE_KEY);
    
    if (!endTime) {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + 45); // 45 days
      endTime = targetDate.getTime().toString();
      localStorage.setItem(STORAGE_KEY, endTime);
    }

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = parseInt(endTime!) - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isExpired = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-2xl w-full space-y-8 text-center relative z-10">
        
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center animate-pulse">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </div>

        <div>
          <span className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-2 block">
            CLAIM SUCCESSFUL
          </span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Congratulations, {userData.name.split(' ')[0]}! <span role="img" aria-label="party">🎉</span>
          </h2>
          <p className="mt-4 text-xl text-slate-300">
            You've successfully claimed <span className="text-brand-primary font-bold">RM8,000</span> worth of Singapore job ads.
          </p>
        </div>

        {/* Reward Card */}
        <div className="mt-10 bg-white rounded-2xl flex flex-col sm:flex-row overflow-hidden shadow-2xl max-w-lg mx-auto border border-white/10">
          <div className="bg-brand-primary p-6 sm:w-1/3 flex flex-col justify-center items-center text-center">
            <span className="text-4xl font-bold text-slate-900">10×</span>
            <span className="text-sm font-bold text-slate-900 mt-1 uppercase tracking-wide">Singapore Job Ads</span>
          </div>
          <div className="p-6 sm:w-2/3 text-left flex flex-col justify-center">
            <h3 className="text-lg font-bold text-slate-900">RM8,000 value — You Pay RM0</h3>
            <p className="text-slate-500 text-sm mt-1">Reserved for {userData.company}</p>
            <p className="text-slate-400 text-xs mt-3">Valid on AJobThing, Maukerja, Ricebowl & Epicareer</p>
          </div>
        </div>

        {/* Countdown */}
        <div className="mt-8 text-center">
          {isExpired ? (
            <p className="text-red-400 font-medium">Your reservation has expired.</p>
          ) : (
            <>
              <p className="text-slate-400 text-sm mb-3">Your free ads are reserved for:</p>
              <div className="flex justify-center gap-3">
                {[
                  { label: 'd', value: timeLeft.days },
                  { label: 'h', value: timeLeft.hours },
                  { label: 'm', value: timeLeft.minutes },
                  { label: 's', value: timeLeft.seconds },
                ].map((block, idx) => (
                  <div key={idx} className="bg-white/10 rounded-lg px-3 py-2 min-w-[60px]">
                    <span className="text-xl font-bold text-white">{block.value}</span>
                    <span className="text-xs text-slate-400 ml-1">{block.label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="mt-8 text-slate-300">
          One last step — login or register to access your 10 free job ads instantly.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all transform hover:-translate-y-0.5">
            Register & Start Posting &rarr;
          </button>
          <button className="bg-transparent border border-slate-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition-all">
            I Have An Account — Login
          </button>
        </div>

      </div>
    </div>
  );
}

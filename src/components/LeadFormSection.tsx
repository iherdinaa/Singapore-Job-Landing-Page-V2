import { useState, useEffect, FormEvent } from 'react';
import { Check } from 'lucide-react';

interface LeadFormSectionProps {
  onSuccess: (data: { name: string; company: string; email: string; phone: string }) => void;
}

export function LeadFormSection({ onSuccess }: LeadFormSectionProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 7, hours: 10, minutes: 46, seconds: 14 });
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: ''
  });

  // Campaign Countdown Logic
  useEffect(() => {
    // Generate a fixed end date 7 days from now (or a specific date)
    // For this demo, we'll just count down continuously
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(targetDate.getHours() + 10);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.company && formData.email && formData.phone) {
      onSuccess(formData);
    }
  };

  const isExpired = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <section className="py-24 bg-brand-navy" id="claim-form">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Copy & Countdown */}
          <div className="mb-12 lg:mb-0">
            <span className="text-brand-primary font-bold tracking-wider uppercase text-sm mb-4 block">
              Limited-Time Offer
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Get RM8,000 Worth Of Job Ads For Free
            </h2>
            <p className="text-xl text-slate-300 mb-10">
              Start hiring today without paying extra. Claim 10 free Singapore job ads instantly.
            </p>

            {isExpired ? (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 mb-10 text-center">
                <span className="text-red-400 font-bold text-xl">Offer Expired</span>
              </div>
            ) : (
              <div className="mb-10">
                <p className="text-slate-400 mb-4 font-medium">Offer ends in:</p>
                <div className="flex gap-4">
                  {[
                    { label: 'DAYS', value: timeLeft.days },
                    { label: 'HRS', value: timeLeft.hours },
                    { label: 'MIN', value: timeLeft.minutes },
                    { label: 'SEC', value: timeLeft.seconds },
                  ].map((block, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center min-w-[80px]">
                      <span className="text-3xl font-bold text-brand-primary mb-1">{block.value}</span>
                      <span className="text-xs text-slate-400 tracking-wider">{block.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ul className="space-y-4">
              {['Reach Singapore job seekers', 'No upfront payment', 'Start posting today'].map((benefit, idx) => (
                <li key={idx} className="flex items-center text-slate-300 text-lg">
                  <Check className="h-6 w-6 text-brand-primary mr-3" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Form Card */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Claim Your 10 Free Singapore Job Ads</h3>
            <p className="text-slate-500 mb-8">4 fields. Takes less than 30 seconds. Get RM8,000 hiring value instantly.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="e.g. Nurul Aina"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div>
                <label htmlFor="company" className="block text-sm font-bold text-slate-700 mb-2">Company Name</label>
                <input
                  type="text"
                  id="company"
                  required
                  placeholder="e.g. ABC Sdn Bhd"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Work Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">WhatsApp Phone Number</label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 py-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-slate-500 font-medium">
                    +60
                  </span>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="12 345 6789"
                    className="flex-1 px-4 py-3 rounded-r-xl border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isExpired}
                className="w-full bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                Claim My Free Ads Now &rarr;
              </button>

              <p className="text-xs text-slate-400 text-center mt-6 leading-relaxed">
                We value your privacy. By submitting this form, you agree that we may contact you about your free Singapore job ads.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

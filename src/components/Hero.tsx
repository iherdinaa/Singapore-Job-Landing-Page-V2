import { CheckCircle2 } from 'lucide-react';
import grid1 from '../assets/images/hero_grid_tall_1785114482271.jpg';
import grid2 from '../assets/images/hero_grid_square_1785114502504.jpg';
import grid3 from '../assets/images/hero_grid_wide_1785114519422.jpg';

export function Hero() {
  const scrollToForm = () => {
    const form = document.getElementById('claim-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white pt-16 pb-12 lg:pt-24 lg:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Soft Background Gradient */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-orange-50/50 via-slate-50/50 to-orange-50/50 rounded-full blur-3xl -z-10 opacity-70"></div>

        <div className="lg:grid lg:grid-cols-2 gap-12 items-center mb-24 relative z-10">
          <div className="max-w-xl">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white mb-6 text-sm font-semibold text-slate-600 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              RM8,000 worth of Singapore job ads — free limited time
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-[#111827] leading-[1.1] mb-6 tracking-tight">
              Post Singapore Jobs for <span className="text-[#FAA221] relative inline-block">FREE
                <svg className="absolute w-full h-3 -bottom-2 left-0 text-[#FAA221]" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,15 Q50,5 100,15" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              A Singapore job ad normally costs <strong>RM800</strong>. Today you get <strong>10 for free</strong> — find top Malaysians and Singaporeans ready to work in your company.
            </p>

            <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 mb-8 shadow-sm max-w-sm">
              <span className="text-slate-400 line-through text-lg font-medium decoration-slate-300 decoration-2">RM8,000</span>
              <span className="text-4xl font-bold text-[#FAA221]">RM0</span>
              <span className="text-slate-600 font-semibold text-sm leading-tight">for 10 Singapore <br/> job ads</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
              <button 
                onClick={scrollToForm}
                className="w-full sm:w-auto bg-[#FAA221] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E08910] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
              >
                Claim RM8,000 in free ads &rarr;
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-600 font-bold hover:text-slate-900 transition-colors flex items-center justify-center gap-2 text-lg"
              >
                See how it works &rarr;
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> No credit card, ever
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Done in 30 seconds
              </div>
            </div>
          </div>
          
          <div className="mt-16 lg:mt-0 w-full hidden md:flex flex-col gap-3 sm:gap-4 h-[450px] lg:h-[550px] relative z-20">
            <div className="flex gap-3 sm:gap-4 h-[55%]">
              <div className="w-[45%] rounded-[24px] overflow-hidden shadow-lg border border-slate-100">
                <img src={grid1} className="w-full h-full object-cover" alt="Talent" />
              </div>
              <div className="w-[55%] rounded-[24px] overflow-hidden shadow-lg border border-slate-100">
                <img src={grid2} className="w-full h-full object-cover" alt="Team Collaboration" />
              </div>
            </div>
            <div className="h-[45%] rounded-[24px] overflow-hidden shadow-lg border border-slate-100">
              <img src={grid3} className="w-full h-full object-cover object-top" alt="Professional" />
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="text-center pt-8">
          <p className="text-sm font-bold text-slate-500 mb-6">
            Trusted by 10,000+ companies
          </p>
          <div className="flex justify-center">
            <img 
              src="https://s3-ap-southeast-1.amazonaws.com/ricebowl/images/marketing-campaign/image-bff4fb17-9052-4b12-ac2d-ee3d719e91e7.png" 
              alt="Trusted Companies Logos" 
              className="h-16 md:h-24 object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

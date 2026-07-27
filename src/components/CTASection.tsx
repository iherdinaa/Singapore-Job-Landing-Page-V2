import { ArrowRight } from 'lucide-react';

export function CTASection() {
  const scrollToForm = () => {
    document.getElementById('claim-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAA221] rounded-[2rem] p-10 md:p-16 text-center shadow-xl">
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-6 leading-tight max-w-3xl mx-auto">
            Your next great hire is scrolling right now.
          </h2>
          <p className="text-lg md:text-xl text-[#111827]/80 font-medium mb-10 max-w-2xl mx-auto">
            The only question is whose ad they'll see — yours, or your competitor's. Make sure it's yours.
          </p>
          <button 
            onClick={scrollToForm}
            className="bg-[#111827] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-2"
          >
            Claim my RM8,000 in free ads <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

import { DollarSign, Layers, Zap } from 'lucide-react';

export function SeoContent() {
  const features = [
    {
      icon: DollarSign,
      title: '100% Free Job Ad',
      description: 'Post your first Singapore job ad for FREE. No hidden fees, no credit card required. Just pure value.'
    },
    {
      icon: Layers,
      title: 'Multi-Platform Reach',
      description: 'One click pushes your ad to Maukerja, Ricebowl, Epicareer, and more. Maximize exposure instantly.'
    },
    {
      icon: Zap,
      title: 'Live for 30 Days',
      description: 'Enjoy 50% longer visibility than the industry standard. Get more applicants for longer.'
    }
  ];

  const scrollToForm = () => {
    document.getElementById('claim-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-white border-t border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4 tracking-tight">
            Why Employers Choose <span className="text-[#FAA221]">AjobThing</span>?
          </h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Helping Singapore and Malaysia employers hire top talents to work in Singapore with FREE job posting.
          </p>
          <div className="w-24 h-1.5 bg-[#FAA221] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all relative overflow-hidden group">
              {/* Decorative top-right accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-[100px] -z-0 opacity-50 group-hover:scale-110 transition-transform"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-[#FAA221]" />
                </div>
                <h3 className="text-xl font-bold text-[#111827] mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {/* Handle bold text conditionally based on content matching */}
                  {feature.description.split(/(FREE|Maukerja,\s*Ricebowl,\s*Epicareer|50%\s*longer\s*visibility)/g).map((part, i) => 
                    /^(FREE|Maukerja,\s*Ricebowl,\s*Epicareer|50%\s*longer\s*visibility)$/.test(part) ? (
                      <strong key={i} className="font-bold text-slate-800">{part}</strong>
                    ) : (
                      part
                    )
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={scrollToForm}
            className="bg-[#FAA221] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#E08910] transition-colors shadow-lg shadow-orange-500/20"
          >
            Start Hiring for Free
          </button>
        </div>
        
      </div>
    </section>
  );
}

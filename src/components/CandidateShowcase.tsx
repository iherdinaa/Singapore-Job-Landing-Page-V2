import { Briefcase, MapPin } from 'lucide-react';
import candidate1 from '../assets/images/candidate_professional_1_1784863418498.jpg';
import candidate2 from '../assets/images/candidate_professional_2_1784863428738.jpg';
import candidate3 from '../assets/images/candidate_3_1784863785083.jpg';
import candidate4 from '../assets/images/candidate_4_1784863799911.jpg';

export function CandidateShowcase() {
  const candidates = [
    {
      name: 'Heena',
      role: 'Graphic Designer',
      experience: '3 years',
      rate: 'Fluent English',
      img: candidate1
    },
    {
      name: 'Stark',
      role: 'Bookkeeper',
      experience: '9 years',
      rate: 'Fluent English',
      img: candidate2
    },
    {
      name: 'Avery',
      role: 'Software Engineer',
      experience: '6 years',
      rate: 'Fluent English',
      img: candidate3
    },
    {
      name: 'William',
      role: 'Marketing Specialist',
      experience: '3 years',
      rate: 'Fluent English',
      img: candidate4
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Decorative light background container like screenshot */}
        <div className="bg-[#E6F3F5] rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          {/* Candidates Scroll/Flex */}
          <div className="flex flex-nowrap overflow-x-auto gap-6 pb-4 snap-x hide-scrollbar">
            {candidates.map((c, i) => (
              <div key={i} className="bg-white rounded-3xl p-5 min-w-[240px] flex-shrink-0 snap-center shadow-sm relative pt-16">
                
                {/* Top tags */}
                <div className="absolute top-4 right-4 bg-brand-navy text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {c.experience}
                </div>

                {/* Content */}
                <div className="flex flex-col h-full justify-end">
                  <h3 className="text-xl font-bold text-slate-900">{c.name}</h3>
                  <p className="text-sm text-slate-500 mb-3">{c.role}</p>
                  
                  <div className="flex items-center text-xs text-slate-600 font-medium mb-4 bg-slate-50 px-3 py-2 rounded-lg w-fit border border-slate-100">
                    <Briefcase className="w-4 h-4 mr-1 text-slate-400" />
                    {c.rate}
                  </div>

                  <img 
                    src={c.img} 
                    alt={c.name}
                    className="w-full h-48 object-cover object-top rounded-2xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Logos Area */}
        <div className="mt-16 text-center">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-8">
            Companies Our Talent Has Worked At
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
            {/* Using text placeholders since we don't have logo images */}
            <span className="text-2xl font-bold font-serif">amazon</span>
            <span className="text-2xl font-bold">shopify</span>
            <span className="text-2xl font-bold font-sans tracking-tighter">Google</span>
            <span className="text-2xl font-bold">KPMG</span>
            <span className="text-2xl font-bold tracking-wider">CHASE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

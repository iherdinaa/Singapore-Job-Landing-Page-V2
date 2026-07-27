import { CheckCircle2 } from 'lucide-react';
import candidate3 from '../assets/images/candidate_3_1784863785083.jpg';
import singaporeMap from '../assets/images/singapore_map_minimalist_1785114900197.jpg';

export function JobCategories() {
  const industries = [
    'Manufacturing & Logistics',
    'Hospitality & F&B',
    'Engineering & Technical',
    'Admin & Corporate',
    'Healthcare & Medical',
    'Information Technology',
    'Retail & Sales',
    'Professional Services',
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Industries We Support
            </h2>
            <p className="text-lg text-slate-600 mb-10 max-w-lg">
              We offer a wide range of roles to meet your company's needs. Whether you are looking for technical expertise or administrative support, we have you covered.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {industries.map((ind, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FAA221]" />
                  <span className="font-bold text-slate-800">{ind}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-bold text-slate-500 italic">And many more!</p>

            <div className="mt-10">
              <button 
                onClick={() => document.getElementById('claim-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#FAA221] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E08910] transition-colors inline-flex items-center gap-2 shadow-lg shadow-orange-500/20"
              >
                Start Hiring Now
                <span>&rarr;</span>
              </button>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative w-full h-[500px] flex items-center justify-center">
              <img 
                src={singaporeMap} 
                alt="Singapore Map" 
                className="absolute inset-0 w-full h-full object-contain opacity-70 scale-125" 
              />
              <div className="relative bg-white p-3 rounded-full shadow-2xl z-20">
                <img src={candidate3} className="w-32 h-32 rounded-full object-cover" alt="Candidate" />
              </div>

              {/* Floating dots for visual balance */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#FAA221] rounded-full z-10 shadow-sm animate-pulse"></div>
              <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-slate-800 rounded-full z-10 shadow-sm animate-bounce"></div>
              <div className="absolute top-2/3 left-1/3 w-3 h-3 bg-emerald-400 rounded-full z-10 shadow-sm"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

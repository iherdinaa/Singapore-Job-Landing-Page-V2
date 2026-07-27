import { CheckCircle2 } from 'lucide-react';
import localImg from '../assets/images/team_sea_collab_1785113161891.jpg';
import myImg from '../assets/images/candidate_sea_headshot_1785113172607.jpg';

export function ComparisonSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
            Expand Your Talent Pool
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Combine local expertise with cross-border talent to build a stronger, more dynamic team for your company.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 relative max-w-5xl mx-auto">
          
          {/* VS Badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-slate-900 text-white rounded-full items-center justify-center font-bold text-xl z-10 border-4 border-white shadow-lg">
            VS
          </div>

          {/* Card 1: Malaysian Talent */}
          <div className="flex-1 bg-slate-50 rounded-3xl p-4 flex flex-col sm:flex-row gap-6 items-center shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <img 
              src={myImg} 
              alt="Malaysian Talent" 
              className="w-full sm:w-48 h-48 object-cover rounded-2xl"
            />
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Malaysian Talent</h3>
                <p className="text-sm text-slate-500">Cross-border hire</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center text-sm font-bold text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#FAA221] mr-2" />
                  Speaks English & Mandarin
                </div>
                <div className="flex items-center text-sm font-bold text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#FAA221] mr-2" />
                  Eager to Relocate & Commute
                </div>
                <div className="flex items-center text-sm font-bold text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#FAA221] mr-2" />
                  Readily Available
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Expensive Local Hiring */}
          <div className="flex-1 bg-white rounded-3xl p-4 flex flex-col sm:flex-row gap-6 items-center shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <img 
              src={localImg} 
              alt="Singapore Talent" 
              className="w-full sm:w-48 h-48 object-cover rounded-2xl"
            />
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Singapore Talent</h3>
                <p className="text-sm text-slate-500">Local hire</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center text-sm font-bold text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-slate-400 mr-2" />
                  Strong Local Market Knowledge
                </div>
                <div className="flex items-center text-sm font-bold text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-slate-400 mr-2" />
                  Immediate Cultural Fit
                </div>
                <div className="flex items-center text-sm font-bold text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-slate-400 mr-2" />
                  High Demand & Competitive
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

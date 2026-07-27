import { Zap } from 'lucide-react';

export function Platforms() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-4">
            ONE NETWORK, TWO PLATFORMS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A2833] mb-6 tracking-tight">
            1 click. 2 platforms. 6,000,000 jobseekers.
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Maukerja and Ricebowl cover every corner of Malaysia's young talent market — across three languages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          
          {/* Maukerja Card */}
          <div className="rounded-[32px] p-8 md:p-10 shadow-sm border border-slate-100 relative overflow-hidden bg-white">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-red-50/80 to-transparent pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="https://s3-ap-southeast-1.amazonaws.com/ricebowl/images/marketing-campaign/image-bab9f609-d5e0-45de-b4da-3f088c864cdb.png" 
                  alt="Maukerja Logo" 
                  className="w-16 h-16 rounded-full object-cover shadow-sm"
                />
                <h3 className="text-3xl font-bold text-[#E53935]">Maukerja</h3>
              </div>
              
              <p className="text-slate-600 font-medium leading-relaxed mb-10 flex-1">
                Malaysia's most-loved job platform for local talent — especially strong among students and entry-level jobseekers.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">4M+</p>
                  <p className="text-xs text-slate-500 font-medium">registered jobseekers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">BM + EN</p>
                  <p className="text-xs text-slate-500 font-medium">bilingual reach</p>
                </div>
              </div>
            </div>
          </div>

          {/* Ricebowl Card */}
          <div className="rounded-[32px] p-8 md:p-10 shadow-sm border border-slate-100 relative overflow-hidden bg-white">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-50/80 to-transparent pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="https://s3-ap-southeast-1.amazonaws.com/ricebowl/images/marketing-campaign/image-d64025cc-40ac-4d21-99c3-f7f86645afd3.png" 
                  alt="Ricebowl Logo" 
                  className="w-16 h-16 rounded-full object-cover shadow-sm"
                />
                <h3 className="text-3xl font-bold text-[#43A047]">Ricebowl</h3>
              </div>
              
              <p className="text-slate-600 font-medium leading-relaxed mb-10 flex-1">
                The go-to platform for Chinese-speaking and urban young professionals, fresh graduates and interns.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">2M+</p>
                  <p className="text-xs text-slate-500 font-medium">registered jobseekers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">EN + 中文</p>
                  <p className="text-xs text-slate-500 font-medium">bilingual reach</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Floating pill */}
        <div className="flex justify-center">
          <div className="bg-[#1A2833] text-white px-8 py-4 rounded-full inline-flex items-center gap-3 shadow-lg hover:bg-slate-900 transition-colors cursor-pointer" onClick={() => document.getElementById('claim-form')?.scrollIntoView({ behavior: 'smooth' })}>
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span className="font-medium">
              Post once — your ad is <span className="text-orange-500">live on both platforms</span> automatically.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

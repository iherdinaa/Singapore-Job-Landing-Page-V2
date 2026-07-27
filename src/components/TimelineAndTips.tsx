import { useState } from 'react';
import hrMeeting from '../assets/images/interview_sea_hr_1785113183302.jpg';

export function TimelineAndTips() {
  const [openStep, setOpenStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: 'Fill The Form',
      description: 'Fill in your basic company details below. It takes less than 1 minute to claim your free jobs.'
    },
    {
      id: 2,
      title: 'Create Account',
      description: 'Sign up for a free employer account. This is where you will manage all your job postings safely.'
    },
    {
      id: 3,
      title: 'Post Your Job',
      description: 'Write your job details and post it. We will share it across our platforms.'
    },
    {
      id: 4,
      title: 'Hire Talent',
      description: 'Receive applications from active job seekers and hire the best candidate quickly.'
    }
  ];

  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600">
            We help you find workers easily. Follow these simple steps.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          
          {/* Accordion Steps */}
          <div className="space-y-4">
            {steps.map((step) => {
              const isOpen = openStep === step.id;
              return (
                <div key={step.id} className={`border-b border-slate-200 pb-4 ${isOpen ? '' : 'opacity-70 hover:opacity-100'}`}>
                  <button 
                    onClick={() => setOpenStep(step.id)}
                    className="w-full flex items-center gap-6 py-4 text-left focus:outline-none"
                  >
                    <div className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg transition-colors
                      ${isOpen ? 'bg-brand-navy text-white' : 'bg-slate-100 text-slate-500'}`}
                    >
                      0{step.id}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                    </div>
                    <div className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-300">
                      {isOpen ? '-' : '+'}
                    </div>
                  </button>
                  
                  {isOpen && (
                    <div className="pl-20 pr-12 pb-4">
                      <p className="text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Image Container */}
          <div className="hidden lg:block">
            <div className="bg-[#E6F3F5] rounded-[32px] p-6 h-full flex items-center justify-center">
              <img 
                src={hrMeeting} 
                alt="HR Interview" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

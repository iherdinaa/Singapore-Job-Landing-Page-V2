import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import teamImg from '../assets/images/team_sea_collab_1785113161891.jpg';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What companies hire Malaysian workers for Singapore jobs?",
      answer: "Many Singapore companies hire Malaysians for manufacturing, logistics, F&B, hospitality, retail, engineering, customer service, and administrative roles."
    },
    {
      question: "Why do Singapore companies hire Malaysians?",
      answer: "Malaysians are valued because of their language skills, location advantage, adaptability, and familiarity with Singapore work culture."
    },
    {
      question: "Can Malaysian companies post Singapore job vacancies?",
      answer: "Yes. Malaysian employers and recruitment agencies can post Singapore job opportunities to attract candidates looking for overseas careers."
    },
    {
      question: "Which jobs are popular for Malaysians working in Singapore?",
      answer: "Popular roles include production operators, warehouse assistants, service crew, hotel staff, engineers, technicians, customer service executives, and administrative roles."
    },
    {
      question: "How can I hire Singapore talent faster?",
      answer: "Post your Singapore job ads on AJobThing to reach active candidates across multiple recruitment platforms."
    },
    {
      question: "How many free Singapore job ads can I claim?",
      answer: "You can claim 10 free Singapore job ad quotas worth RM8,000 total value."
    },
    {
      question: "Where will my Singapore job ads appear?",
      answer: "Your job ads will be promoted across AJobThing, Maukerja, Ricebowl, and Epicareer."
    },
    {
      question: "How do I post a Singapore job?",
      answer: "Fill in the claim form. Register or login. Create your Singapore job posting and start receiving applications."
    }
  ];

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-slate-100 text-slate-500 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-widest mb-4">
            FAQS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#111827]">
            Frequently Asked <span className="text-[#FAA221]">Questions</span>
          </h2>
        </div>

        <div className="lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-4 mb-12 lg:mb-0">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`bg-white border rounded-xl overflow-hidden transition-all duration-200 ${isOpen ? 'border-slate-300 shadow-sm' : 'border-slate-100 hover:border-slate-200'}`}
                >
                  <button
                    onClick={() => toggleOpen(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  >
                    <span className="font-bold text-lg text-slate-800">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="text-slate-400 flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="text-slate-400 flex-shrink-0 ml-4" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0">
                      <p className="text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Support Card */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-6">
            <div className="relative rounded-[2rem] overflow-hidden p-8 lg:p-10 text-center shadow-xl">
              {/* Background with image blend */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-[#FAA221] to-[#E08910] mix-blend-multiply z-10"
              ></div>
              <img 
                src={teamImg} 
                alt="Support Team" 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 z-0 mix-blend-overlay"
              />
              
              <div className="relative z-20">
                <h3 className="text-4xl font-serif italic font-bold text-white mb-6 leading-tight">
                  Need help <br /> hiring?
                </h3>
                <p className="text-white/90 font-medium mb-8">
                  If you're unsure which category fits your job, our hiring support team is happy to help you find the best talent.
                </p>
                <a 
                  href="https://api.whatsapp.com/send?phone=601161825519&text=Hi%2C%20admin.%20I%20saw%20your%20landing%20page%20for%20FREE%20singapore%20job%20ads.%20Can%20you%20assist%20me%3F" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-black text-white hover:bg-slate-900 transition-colors rounded-full font-bold py-4 px-6 w-full flex justify-center items-center gap-2 mb-4"
                >
                  Chat with Support <MessageCircle className="w-5 h-5" />
                </a>
                <p className="text-white/80 text-sm">
                  Typically replies in few minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

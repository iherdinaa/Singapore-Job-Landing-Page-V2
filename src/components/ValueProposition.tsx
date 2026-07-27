import { MapPin, MessageCircle, ShieldCheck, UsersRound } from 'lucide-react';

export function ValueProposition() {
  const cards = [
    {
      title: 'Close Location',
      description: 'Malaysia and Singapore are very close neighbors. Many workers, especially those living in Johor, can easily travel to work every day or move to Singapore without any big problems.',
      icon: MapPin,
    },
    {
      title: 'Language Advantage',
      description: 'Communication is never an issue. These candidates speak English very well. They can also speak Mandarin, Malay, and other languages. This makes them perfect for any team.',
      icon: MessageCircle,
    },
    {
      title: 'Strong Work Ethic',
      description: 'Employers love hiring from this group because they are very dedicated. They are well known for being hardworking, eager to learn new things, and highly committed to their jobs.',
      icon: ShieldCheck,
    },
    {
      title: 'Large Talent Pool',
      description: 'You do not have to wait a long time to find workers locally. By hiring from outside, you can quickly find thousands of good people who are ready to join your company right away.',
      icon: UsersRound,
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100" id="why-ajobthing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Malaysian Talent Is Valuable For Singapore Companies
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Hiring talent from across the border brings many great benefits to your business. Here are the top reasons why companies prefer these workers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300">
              <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 text-brand-primary shadow-sm border border-orange-100">
                <card.icon size={36} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

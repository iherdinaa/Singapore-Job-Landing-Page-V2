import { Globe2, Zap, Users } from 'lucide-react';

export function Features() {
  const features = [
    {
      title: 'Top-Tier Talent, Hassle Free',
      description: 'We find candidates who are ready to work. You don\'t need to spend hours searching.',
      icon: Users,
    },
    {
      title: 'Flexible Hiring Solutions',
      description: 'Find workers for short-term projects or long-term jobs. We fit your company needs.',
      icon: Globe2,
    },
    {
      title: '100% Satisfaction',
      description: 'Get applications from qualified people. If it doesn\'t work out, you still saved on ad costs.',
      icon: Zap,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
            We Bring The Best Talent To You
          </h2>
          <p className="text-lg text-slate-600">
            Our platform helps you locate, screen, and interview the best candidates easily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className={`rounded-[32px] p-10 text-center flex flex-col items-center ${index === 0 ? 'bg-brand-navy text-white shadow-xl' : 'bg-slate-50 border border-slate-200'}`}>
              <div className="mb-8 text-brand-primary">
                <feature.icon size={48} strokeWidth={1.5} />
              </div>
              <h3 className={`text-xl font-bold mb-4 ${index === 0 ? 'text-white' : 'text-slate-900'}`}>{feature.title}</h3>
              <p className={`leading-relaxed text-sm ${index === 0 ? 'text-slate-300' : 'text-slate-600'}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

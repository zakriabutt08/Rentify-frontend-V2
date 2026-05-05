export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Search Property',
      description: 'Use our smart search to find the perfect property that matches your budget, location, and specific preferences.'
    },
    {
      number: '02',
      title: 'Contact Owner',
      description: 'Connect directly with verified property owners or agents to schedule a viewing or ask detailed questions.'
    },
    {
      number: '03',
      title: 'Rent Easily',
      description: 'Complete paperless digital agreements and secure your payment through our protected gateway. Move in hassle-free.'
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary-600 font-bold tracking-tight uppercase text-sm mb-3">Simple Process</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
            How Rentify Works
          </p>
          <div className="mt-4 w-24 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-200 border-dashed border-t-2 border-slate-300 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl border-4 border-slate-50 flex items-center justify-center mb-8 relative group">
                <div className="absolute inset-0 rounded-full bg-primary-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <span className="text-3xl font-black text-primary-600 font-mono tracking-tighter">
                  {step.number}
                </span>
                {/* Arrow indicator for first two steps */}
                {index < 2 && (
                  <div className="hidden md:block absolute -right-8 top-1/2 -translate-y-1/2 text-slate-300">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed max-w-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Search, ShieldCheck, LayoutDashboard, Zap } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Easy Property Search',
      description: 'Find your dream home quickly with our advanced filters and intuitive map-based search interface.',
      icon: <Search className="w-6 h-6 text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Secure Listings',
      description: 'Every property is verified by our team to ensure you get exactly what you see, with no surprises.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      color: 'bg-emerald-50'
    },
    {
      title: 'User Dashboard',
      description: 'Manage your saved properties, communications, and rental agreements in one centralized location.',
      icon: <LayoutDashboard className="w-6 h-6 text-primary-600" />,
      color: 'bg-primary-50'
    },
    {
      title: 'Fast Communication',
      description: 'Connect instantly with property owners or tenants through our built-in secure messaging system.',
      icon: <Zap className="w-6 h-6 text-amber-600" />,
      color: 'bg-amber-50'
    }
  ];

  return (
    <section className="py-24 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">Why Choose Rentify</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need for a better rental experience
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            We've built tools that make finding, renting, and managing properties smoother and more reliable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary-100 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

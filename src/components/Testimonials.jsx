import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Tenant",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "Rentify made finding my new apartment an absolute breeze. The process was transparent, the landlord was verified, and I could sign everything digitally. Highly recommended for anyone looking to move without the headache.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Property Owner",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "As a landlord, managing multiple properties used to be a nightmare. Since switching to Rentify, I've reduced my vacancy rate to almost zero and communicating with tenants has never been easier. The platform is robust and intuitive.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Tenant",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "The virtual tours and detailed neighborhood data helped me choose a place before I even relocated to my new city. When I finally arrived, it looked exactly like the photos. The support team was also incredibly responsive.",
      rating: 4
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl mix-blend-screen opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl mix-blend-screen opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-400 font-semibold tracking-wider uppercase text-sm mb-2">Testimonials</h2>
          <p className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Loved by Tenants and Owners
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-slate-700 hover:bg-slate-800 transition-colors">
              <Quote className="w-10 h-10 text-primary-500/40 mb-6" />
              
              <p className="text-slate-300 mb-8 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center mt-auto border-t border-slate-700/50 pt-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full border-2 border-primary-500 object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
                <div className="ml-auto flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} 
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

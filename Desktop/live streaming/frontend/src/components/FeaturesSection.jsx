import React from 'react';
import { Video, Gamepad2, Camera, Users } from 'lucide-react';

const features = [
  {
    id: 'streaming',
    icon: <Video size={32} className="text-red-600" />,
    title: 'Real-time Face-Camera Live Streaming',
    desc: 'Virtual coin economy system, subscriptions, VIP features and more.',
    href: '#streaming',
    highlight: false,
  },
  {
    id: 'gaming',
    icon: <Gamepad2 size={32} className="text-red-600" />,
    title: 'Skill-based Gaming',
    desc: 'Compete, earn rewards, and challenge friends.',
    href: '#gaming',
    highlight: true,
  },
  {
    id: 'photo',
    icon: <Camera size={32} className="text-red-600" />,
    title: 'Beauty-Enhanced Photo/Video',
    desc: 'Create beautiful content with filters and tools.',
    href: '#photo',
    highlight: false,
  },
  {
    id: 'social',
    icon: <Users size={32} className="text-red-600" />,
    title: 'Social Entertainment Hub',
    desc: 'Enjoy verified, secure interaction experiences.',
    href: '#sponsor',
    highlight: false,
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-12 px-4 bg-white">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f) => (
            <a
              key={f.id}
              href={f.href}
              className={`group flex flex-col gap-3 p-8 rounded-2xl border-2 transition-all duration-300 cursor-pointer
                ${f.highlight
                  ? 'border-red-400 bg-gradient-to-br from-red-50 to-white shadow-lg shadow-red-100'
                  : 'border-gray-100 bg-white hover:border-red-300 hover:shadow-lg hover:shadow-red-50'
                }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors
                ${f.highlight ? 'bg-red-100' : 'bg-gray-50 group-hover:bg-red-50'}`}
              >
                {f.icon}
              </div>
              <div>
                <h3 className="text-red-600 font-bold text-lg mb-1 leading-snug">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

import React from 'react';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fff5f5 0%, #fff 40%, #fff5f5 100%)',
        minHeight: '520px',
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #ef4444, transparent)', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #ef4444, transparent)', transform: 'translate(-30%, 30%)' }}
      />

      <div className="max-w-screen-xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Slider Images */}
        <div className="relative flex flex-col gap-4">
          <SliderCard
            img="/hero_banner.png"
            title="All Direction Device Finding Lost Device System"
            desc="eRupai prevents theft — all 0° to 360° all direction device finding. Lost device system — after restore factory settings, track the device anytime via API."
            badge="360°"
          />
        </div>

        {/* Right: Streaming card */}
        <div className="relative">
          <SliderCard
            img="/streaming_card.png"
            title="Live Streaming Platform"
            desc="Real-time face-camera live streaming with virtual coin economy, subscriptions, VIP features and more."
            badge="LIVE"
            badgeColor="bg-red-600"
          />
        </div>
      </div>
    </section>
  );
};

const SliderCard = ({ img, title, desc, badge, badgeColor = 'bg-black' }) => (
  <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
    <img
      src={img}
      alt={title}
      className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
    {/* Badge */}
    <div
      className={`absolute top-4 left-4 ${badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow`}
    >
      {badge}
    </div>
    {/* Text */}
    <div className="absolute bottom-0 left-0 right-0 p-5">
      <h3 className="text-white font-bold text-lg leading-tight mb-1">{title}</h3>
      <p className="text-white/80 text-sm leading-relaxed line-clamp-3">{desc}</p>
    </div>
  </div>
);

export default HeroSection;

import { ArrowLeft } from 'lucide-react';



const TeamPage = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white">

      {/* Top Navbar */}
      <div className="bg-red-600 w-full z-50 shadow">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
              <span className="text-red-600 font-black text-base leading-none">e</span>
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">
              e<span className="text-yellow-300">Rupai</span>
            </span>
          </a>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 border border-white/30 hover:border-white text-white text-xs font-semibold px-4 py-2 rounded-full transition-all bg-white/10"
          >
            <ArrowLeft size={14} /> Home
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden bg-white px-6 py-16 border-b border-gray-100">
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-3">Team</p>
            <h1 className="text-gray-900 font-black text-4xl md:text-5xl leading-tight mb-5">
              Small team.<br />
              Big <span className="text-red-600">ideas.</span>
            </h1>
            <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
              We're a distributed team of engineers, designers, and creators.
              We move fast, ship weekly, and put our community first.
            </p>
          </div>

          {/* Right: Team collage image */}
          <div className="max-w-md mx-auto md:mx-0 md:ml-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-100 aspect-square">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop&q=80"
              alt="eRupai Team Collage"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Join banner */}
      <div className="max-w-screen-xl mx-auto px-6 pb-16">
        <div className="mt-14 rounded-2xl border-2 border-dashed border-red-200 p-8 text-center bg-red-50/50">
          <p className="text-red-400 text-xs font-bold uppercase tracking-widest mb-2">We're hiring in 2026</p>
          <h3 className="text-gray-900 font-black text-2xl mb-3">Want to join the team?</h3>
          <p className="text-gray-500 text-sm max-w-sm mx-auto mb-5">
            We're always looking for passionate builders. Check out our open roles.
          </p>
          <button className="bg-red-600 hover:bg-red-500 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-red-200">
            View open roles →
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;

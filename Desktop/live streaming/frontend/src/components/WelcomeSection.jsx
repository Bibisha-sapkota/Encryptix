import React from 'react';
import { Apple, Smartphone } from 'lucide-react';

const WelcomeSection = () => {
  return (
    <section id="about" className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #fff5f5 0%, #ffffff 50%, #fff5f5 100%)' }}>
      <div className="max-w-screen-xl mx-auto text-center">
        {/* Welcome heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 mb-4">
          Welcome to eRupai
        </h1>
        <p className="text-gray-500 text-base md:text-lg mb-12 max-w-lg mx-auto">
          Your ultimate streaming platform for live content, gaming, and social entertainment
        </p>

        {/* Download section */}
        <div
          className="max-w-2xl mx-auto rounded-2xl px-8 py-10 mb-16"
          style={{
            background: 'linear-gradient(135deg, #fff5f5 0%, #fff 60%, #fff5f5 100%)',
            border: '1px solid #fecaca',
            boxShadow: '0 8px 32px rgba(239,68,68,0.08)',
          }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-red-600 mb-3">
            Download eRupai App
          </h2>
          <p className="text-gray-500 text-sm mb-7">
            Experience the ultimate streaming platform on your mobile device
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {/* App Store */}
            <a
              href="#"
              className="flex items-center gap-2 border-2 border-gray-800 rounded-xl px-5 py-3 hover:bg-gray-800 hover:text-white transition-all group"
            >
              <Apple size={28} className="text-gray-800 group-hover:text-white" />
              <div className="text-left">
                <p className="text-xs text-gray-500 group-hover:text-gray-300 leading-none">Download on the</p>
                <p className="text-sm font-bold text-gray-800 group-hover:text-white">App Store</p>
              </div>
            </a>

            {/* Google Play */}
            <a
              href="#"
              className="flex items-center gap-2 border-2 border-gray-800 rounded-xl px-5 py-3 hover:bg-gray-800 hover:text-white transition-all group"
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                <path d="M3.18 23.83a2 2 0 001.08-.31l12.26-7.08-2.72-2.73L3.18 23.83z" fill="#EA4335"/>
                <path d="M22.14 10.28l-2.62-1.51-3.06 3.06 3.06 3.05 2.65-1.53a1.5 1.5 0 000-3.07z" fill="#FBBC04"/>
                <path d="M1.11 1.34A2 2 0 001 2v20a2 2 0 00.11.66l12-12-12-11.32z" fill="#4285F4"/>
                <path d="M16.54 12L13.82 9.28 1.11 1.34l10.57 10.57L16.54 12z" fill="#34A853"/>
              </svg>
              <div className="text-left">
                <p className="text-xs text-gray-500 group-hover:text-gray-300 leading-none">GET IT ON</p>
                <p className="text-sm font-bold text-gray-800 group-hover:text-white">Google Play</p>
              </div>
            </a>

            {/* Android APK */}
            <a
              href="#"
              className="flex items-center gap-2 border-2 border-gray-800 rounded-xl px-5 py-3 hover:bg-gray-800 hover:text-white transition-all group"
            >
              <Smartphone size={28} className="text-gray-800 group-hover:text-white" />
              <div className="text-left">
                <p className="text-xs text-gray-500 group-hover:text-gray-300 leading-none">Download for</p>
                <p className="text-sm font-bold text-gray-800 group-hover:text-white">Android APK</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;

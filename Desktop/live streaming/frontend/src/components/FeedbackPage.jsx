import React, { useState } from 'react';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';

const FeedbackPage = ({ onBack }) => {
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [thoughts, setThoughts] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emojis = [
    { rating: 1, char: '😢', label: 'Sad' },
    { rating: 2, char: '😐', label: 'Neutral' },
    { rating: 3, char: '🙂', label: 'Happy' },
    { rating: 4, char: '😄', label: 'Grinning' },
    { rating: 5, char: '🤩', label: 'Star-struck' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedEmoji) {
      alert('Please select how you are feeling today!');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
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

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-6 py-20 flex flex-col items-center">
        <div className="w-full max-w-xl text-left animate-fade-in-up">
          <span className="text-red-600 font-bold text-xs uppercase tracking-widest block mb-3">
            Feedback
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Tell us <span className="text-red-600">everything.</span>
          </h1>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-10">
            Wins, gripes, wild ideas — send them all our way.
          </p>

          {submitted ? (
            <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-xl shadow-gray-100 text-center animate-fade-in-up">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6 text-red-600">
                <CheckCircle size={36} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto mb-6">
                Your feedback has been submitted successfully. We read every submission to make eRupai better for you.
              </p>
              <button
                onClick={onBack}
                className="bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-lg shadow-red-600/20 active:scale-95"
              >
                Back to Home
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-100/50 space-y-6">
              {/* Emoji Rating */}
              <div className="space-y-3">
                <label className="block text-gray-900 font-bold text-sm">
                  How's eRupai feeling today?
                </label>
                <div className="flex gap-3">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji.rating}
                      type="button"
                      onClick={() => setSelectedEmoji(emoji.rating)}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 bg-white border ${
                        selectedEmoji === emoji.rating
                          ? 'border-red-500 ring-2 ring-red-100 scale-110 shadow-sm'
                          : 'border-gray-100 hover:border-gray-300 hover:scale-105'
                      }`}
                      title={emoji.label}
                    >
                      {emoji.char}
                    </button>
                  ))}
                </div>
              </div>

              {/* Thoughts Area */}
              <div className="space-y-2">
                <label className="block text-gray-900 font-bold text-sm">
                  What can we improve?
                </label>
                <textarea
                  value={thoughts}
                  onChange={(e) => setThoughts(e.target.value)}
                  placeholder="Type your thoughts..."
                  rows="5"
                  required
                  className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all resize-none"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-gray-900 font-bold text-sm">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="So we can follow up"
                  className="w-full bg-white border border-gray-100 rounded-2xl px-4 py-3.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-all shadow-lg shadow-red-600/20 active:scale-95 w-fit"
              >
                <Send size={14} className="fill-current" />
                <span>Submit feedback</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;

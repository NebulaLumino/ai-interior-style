'use client';

import { useState } from 'react';

const ACCENT = 'from-orange-500 to-orange-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-orange-400';
const ACCENT_BORDER = 'border-orange-500/30';
const ACCENT_BG = 'bg-orange-500/10';

interface QuizAnswer {
  aesthetic: string;
  colors: string;
  furniture: string;
  budget: string;
  lifestyle: string;
  skipQuiz: string;
}

export default function InteriorStylePage() {
  const [form, setForm] = useState<QuizAnswer>({ aesthetic: '', colors: '', furniture: '', budget: '', lifestyle: '', skipQuiz: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional interior designer. Generate a comprehensive interior design style profile and cohesive design direction based on the following preferences:

**Preferred Aesthetic:** ${form.aesthetic || 'Not specified'}
**Color Preferences:** ${form.colors || 'Not specified'}
**Furniture Style:** ${form.furniture || 'Not specified'}
**Budget Range:** ${form.budget || 'Not specified'}
**Lifestyle & Use:** ${form.lifestyle || 'Not specified'}
**Style Description (skip quiz):** ${form.skipQuiz || 'None'}

Please provide:
1. Your identified design style profile with a name and description
2. A color palette with specific hex codes and paint brand suggestions (Benjamin Moore, Sherwin-Williams, Farrow & Ball)
3. Furniture style recommendations and where to find them
4. Key design elements and materials to incorporate
5. Decor accents and finishing touches
6. Rooms to focus on first
7. Budget breakdown suggestions (luxury vs. affordable alternatives)

Format with clear markdown sections and bullet points.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof QuizAnswer) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L6.75 2.906" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Interior Style Quiz</h1>
          <p className="text-gray-400 text-sm">Discover your design style and get a complete interior direction</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Design Preferences</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Preferred Aesthetic</label>
              <select value={form.aesthetic} onChange={update('aesthetic')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-orange-500/60">
                <option value="">Select aesthetic...</option>
                {['Modern/Minimalist', 'Traditional/Classic', 'Scandinavian', 'Industrial', 'Bohemian', 'Coastal/Nautical', 'Mid-Century Modern', 'Farmhouse/Rustic', 'Art Deco', 'Japandi', 'Not Sure'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Color Preferences</label>
              <select value={form.colors} onChange={update('colors')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-orange-500/60">
                <option value="">Select color mood...</option>
                {['Neutrals & Warm Whites', 'Cool Grays & Blues', 'Earthy Tones & Greens', 'Bold & Dark', 'Warm & Earthy', 'All White/Minimal', 'Colorful & Vibrant'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Furniture Style</label>
              <select value={form.furniture} onChange={update('furniture')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-orange-500/60">
                <option value="">Select furniture style...</option>
                {['Sleek & Low-Profile', 'Antique/Vintage Finds', 'Handcrafted/Artisan', 'IKEA/Flat-Pack Ready', 'Custom Built-In', 'Mixed Eclectic'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Budget Range</label>
              <select value={form.budget} onChange={update('budget')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-orange-500/60">
                <option value="">Select budget...</option>
                {['Budget (Under $2,000)', 'Moderate ($2,000 - $10,000)', 'Mid-Range ($10,000 - $30,000)', 'High-End ($30,000 - $100,000)', 'Luxury ($100,000+)'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Lifestyle & Use</label>
              <select value={form.lifestyle} onChange={update('lifestyle')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-orange-500/60">
                <option value="">Select lifestyle...</option>
                {['Family with Kids', 'Couple/Professionals', 'Single/Young Adult', 'Entertaining Focused', 'Work from Home', 'Pet-Friendly'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER}`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider mb-3`}>Or Skip the Quiz</h2>
            <textarea value={form.skipQuiz} onChange={update('skipQuiz')} rows={3} placeholder="Describe your desired interior style in your own words (e.g., 'I want a cozy reading nook with warm wood tones and lots of plants')..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-orange-500/60 placeholder-gray-600 resize-none" />
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Analyzing Your Style...' : 'Generate My Design Direction'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

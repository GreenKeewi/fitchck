'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Item } from '@/types';

type Mode = 'AI Pick' | 'Random' | 'Vibe';

export default function GeneratePage() {
  const [mode, setMode] = useState<Mode>('Vibe');
  const [vibe, setVibe] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutfit, setGeneratedOutfit] = useState<Item[] | null>(null);

  async function handleGenerate() {
    setIsGenerating(true);
    setGeneratedOutfit(null);
    try {
      const response = await fetch('/api/generate-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vibe, mode }),
      });
      const data = await response.json();
      if (data.outfit) {
        setGeneratedOutfit(data.outfit);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Generation failed. Make sure you have items in your closet!');
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleSaveFit() {
    if (!generatedOutfit) return;
    try {
      const { error } = await supabase.from('outfits').insert({
        name: vibe || (mode === 'Random' ? 'Random Selection' : 'AI Styled Fit'),
        items: generatedOutfit,
        source: mode === 'Random' ? 'Random' : 'AI',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      });
      if (error) throw error;
      alert('Fit saved!');
    } catch (error) {
      console.error('Save failed:', error);
    }
  }

  const top = generatedOutfit?.find(i => i.category === 'Tops');
  const bottom = generatedOutfit?.find(i => i.category === 'Bottoms');
  const outerwear = generatedOutfit?.find(i => i.category === 'Outerwear');
  const footwear = generatedOutfit?.find(i => i.category === 'Footwear');
  const accessory = generatedOutfit?.find(i => i.category === 'Accessories');

  return (
    <div className="px-6 max-w-2xl mx-auto min-h-screen">
      {/* Mode Selector */}
      <section className="mb-6">
        <div className="flex gap-2 p-1.5 bg-white/50 rounded-2xl overflow-hidden">
          {(['AI Pick', 'Random', 'Vibe'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-3 px-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
                mode === m ? 'bg-white shadow-sm' : 'opacity-50 hover:bg-white/30'
              }`}
            >
              {m === 'AI Pick' ? '🤖' : m === 'Random' ? '🎲' : '🌀'} {m}
            </button>
          ))}
        </div>
      </section>

      {/* Vibe Input Section */}
      <section className="mb-6">
        <div className="relative group">
          <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#5c5b5b] mb-2 px-1">
            What&apos;s the occasion?
          </label>
          <input
            className="w-full bg-transparent border-b-2 border-black/10 focus:border-[#a9ee57] focus:ring-0 text-xl font-headline py-4 transition-all outline-none"
            placeholder="e.g. going out tonight"
            type="text"
            value={vibe}
            onChange={(e) => setVibe(e.target.value)}
          />
        </div>
      </section>

      {/* Primary Action */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="w-full bg-[#a9ee57] text-[#254100] font-headline font-extrabold text-base py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all mb-6 flex items-center justify-center gap-3 disabled:opacity-50 disabled:scale-100"
      >
        {isGenerating ? 'Cooking... 👨‍🍳' : 'Generate Fit 🪄'}
      </button>

      {/* Result View */}
      {(generatedOutfit || isGenerating) && (
        <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-end px-1">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#5c5b5b]">The Selection</h3>
            {isGenerating && (
              <div className="flex items-center gap-2 text-[#a9ee57] animate-pulse">
                <span className="material-symbols-outlined text-sm">restaurant</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">cooking your fit rn 👨‍🍳</span>
              </div>
            )}
          </div>

          <div className="bg-white p-5 rounded-[2rem] shadow-sm flex flex-col items-center gap-2">
            {/* Mannequin Style Vertical Stack */}
            {outerwear && (
              <div className="w-full max-w-[280px] aspect-[4/5] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                <img alt="Outerwear" className="w-full h-full object-cover" src={outerwear.image_url} />
              </div>
            )}
            {top && (
              <div className="w-full max-w-[240px] aspect-[4/5] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 -mt-8 relative z-10">
                <img alt="Top" className="w-full h-full object-cover" src={top.image_url} />
              </div>
            )}
            {bottom && (
              <div className="w-full max-w-[220px] aspect-[3/4] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 -mt-12 relative z-20">
                <img alt="Bottom" className="w-full h-full object-cover" src={bottom.image_url} />
              </div>
            )}
            {footwear && (
              <div className="w-full max-w-[180px] aspect-[3/2] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 -mt-6 relative z-30">
                <img alt="Footwear" className="w-full h-full object-cover" src={footwear.image_url} />
              </div>
            )}
            {accessory && (
              <div className="absolute top-10 right-10 w-24 h-24 rounded-xl overflow-hidden border-2 border-white shadow-lg rotate-12">
                <img alt="Accessory" className="w-full h-full object-cover" src={accessory.image_url} />
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex gap-4 pt-4 pb-12">
            <button
              onClick={handleSaveFit}
              className="flex-1 border-2 border-[#a9ee57] text-[#2f2e2e] font-headline font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#a9ee57]/10 transition-colors"
            >
              <span className="material-symbols-outlined">bookmark</span>
              Save Fit 🔖
            </button>
            <button
              onClick={handleGenerate}
              className="flex-1 bg-[#ebe7e7] text-[#2f2e2e] font-headline font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#dfdcdc] transition-colors"
            >
              <span className="material-symbols-outlined">refresh</span>
              Reroll 🔄
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

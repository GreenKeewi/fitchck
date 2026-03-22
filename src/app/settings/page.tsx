'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Profile, Stats } from '@/types';

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<Stats>({
    itemCount: 0,
    generatedCount: 0,
    savedCount: 0,
    mostWorn: 'Tops Hoarder',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      // Fetch Profile
      const { data: profileData } = await supabase.from('profiles').select('*').single();
      if (profileData) setProfile(profileData);
      else setProfile(MOCK_PROFILE);

      // Fetch Stats
      const { count: itemCount } = await supabase.from('items').select('*', { count: 'exact', head: true });
      const { data: outfits } = await supabase.from('outfits').select('source');

      setStats({
        itemCount: itemCount || 142,
        generatedCount: outfits?.filter(o => o.source === 'AI').length || 89,
        savedCount: outfits?.length || 24,
        mostWorn: 'Tops Hoarder',
      });
    } catch (error) {
      console.error('Error fetching settings data:', error);
      setProfile(MOCK_PROFILE);
    } finally {
      setLoading(false);
    }
  }

  if (!profile) return null;

  return (
    <main className="max-w-xl mx-auto px-6 pb-32 pt-8 min-h-screen">
      {/* Identity Section */}
      <section className="mb-12">
        <div className="flex flex-col items-center text-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-[#a9ee57] rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-[#a9ee57] to-[#ffbcf7]">
              <img
                alt="Profile photo"
                className="w-full h-full rounded-full object-cover border-4 border-[#f9f6f5]"
                src={profile.avatar_url}
              />
            </div>
            <button className="absolute bottom-1 right-1 bg-white text-[#3d6600] p-2 rounded-full shadow-lg">
              <span className="material-symbols-outlined text-sm">edit</span>
            </button>
          </div>
          <h2 className="mt-6 text-4xl font-headline font-extrabold tracking-tighter text-[#2f2e2e]">{profile.name}</h2>
          <div className="mt-3 inline-flex items-center px-4 py-1.5 rounded-full bg-[#a9ee57] text-[#254100] font-['Be_Vietnam_Pro'] text-xs font-bold tracking-wider uppercase">
            {profile.vibe}
          </div>

          <div className="mt-8 w-full space-y-3">
            {[
              { label: 'Vibe', value: profile.vibe },
              { label: 'Icons', value: profile.icons },
              { label: 'Go-to Combo', value: profile.go_to_combo },
            ].map((pref) => (
              <div key={pref.label} className="bg-white/50 p-4 rounded-xl flex items-center justify-between group hover:bg-white transition-colors cursor-pointer">
                <div className="text-left">
                  <p className="text-[10px] text-[#787676] font-bold tracking-widest uppercase mb-1">{pref.label}</p>
                  <p className="text-[#2f2e2e] font-medium">{pref.value}</p>
                </div>
                <span className="material-symbols-outlined text-[#afacac] group-hover:text-[#3d6600] transition-colors">chevron_right</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section (Bento Grid) */}
      <section className="mb-12">
        <h3 className="font-headline text-lg font-bold mb-6 flex items-center gap-2">
          <span className="w-2 h-2 bg-[#a9ee57] rounded-full"></span>
          Stats
        </h3>
        <div className="grid grid-cols-6 grid-rows-2 gap-4 h-[320px]">
          <div className="col-span-3 row-span-1 bg-white rounded-xl p-5 flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-sm">
            <span className="material-symbols-outlined text-[#3d6600] text-2xl">checkroom</span>
            <div>
              <p className="text-3xl font-headline font-black">{stats.itemCount}</p>
              <p className="text-xs text-[#787676] font-bold uppercase tracking-tighter">Items</p>
            </div>
          </div>
          <div className="col-span-3 row-span-1 bg-white rounded-xl p-5 flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-sm">
            <span className="material-symbols-outlined text-[#ffbcf7] text-2xl">auto_awesome</span>
            <div>
              <p className="text-3xl font-headline font-black">{stats.generatedCount}</p>
              <p className="text-xs text-[#787676] font-bold uppercase tracking-tighter">Generated</p>
            </div>
          </div>
          <div className="col-span-2 row-span-1 bg-[#0e0e0e] text-white rounded-xl p-4 flex flex-col justify-center items-center text-center">
            <p className="text-2xl font-headline font-black text-[#a9ee57]">{stats.savedCount}</p>
            <p className="text-[10px] uppercase font-bold tracking-widest">Saved</p>
          </div>
          <div className="col-span-4 row-span-1 bg-white rounded-xl p-5 flex items-center gap-4 hover:scale-[1.02] transition-transform shadow-sm overflow-hidden">
            <div className="bg-[#f3f0ef] p-3 rounded-full">
              <span className="material-symbols-outlined text-[#3d6600]">local_fire_department</span>
            </div>
            <div>
              <p className="text-xs text-[#787676] font-bold uppercase tracking-tighter">Most Worn</p>
              <p className="text-sm font-bold">{stats.mostWorn}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closet Health (AI Insights) */}
      <section className="mb-12">
        <div className="relative overflow-hidden bg-white rounded-2xl p-6 border-2 border-[#a9ee57] shadow-[0_0_30px_rgba(169,238,87,0.15)]">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#a9ee57] opacity-10 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-[#a9ee57]" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
            <h3 className="font-headline font-bold text-lg">Closet Health</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <span className="material-symbols-outlined text-[#b02500] text-xl">warning</span>
              <p className="text-sm leading-relaxed">You have <span className="font-bold">12 tops</span> and <span className="font-bold">3 bottoms</span>, that’s chaotic.</p>
            </li>
            <li className="flex gap-4">
              <span className="material-symbols-outlined text-[#a200a9] text-xl">shopping_basket</span>
              <p className="text-sm leading-relaxed">You’re missing a good <span className="font-bold text-[#a200a9]">layering piece</span>.</p>
            </li>
            <li className="flex gap-4">
              <span className="material-symbols-outlined text-[#3d6600] text-xl">check_circle</span>
              <p className="text-sm leading-relaxed"><span className="font-bold">90% of your closet is black</span>, respect.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Preferences Section */}
      <section className="mb-12">
        <h3 className="font-headline text-lg font-bold mb-6">Preferences</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between py-4 border-b border-black/5 hover:px-2 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-[#787676] group-hover:text-[#3d6600]">style</span>
              <span className="font-medium">Update Style Prefs</span>
            </div>
            <span className="material-symbols-outlined text-[#afacac]">navigate_next</span>
          </div>

          <div className="py-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-[#787676]">psychology</span>
                <span className="font-medium">AI Boldness</span>
              </div>
              <span className="text-xs font-bold text-[#a9ee57] bg-[#0e0e0e] px-2 py-0.5 rounded uppercase tracking-tighter">Safe</span>
            </div>
            <div className="relative h-2 w-full bg-[#ebe7e7] rounded-full overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-[#a9ee57] to-[#ffbcf7] rounded-full"></div>
            </div>
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#787676]">
              <span>Safe</span>
              <span>Unhinged</span>
            </div>
          </div>
        </div>
      </section>

      {/* App Settings */}
      <section className="mb-12 pt-8 border-t border-black/5">
        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-[#787676]">notifications</span>
              <span className="font-medium">Notifications</span>
            </div>
            <div className="w-10 h-5 bg-[#a9ee57] rounded-full relative">
              <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
            </div>
          </button>
          <button className="w-full flex items-center gap-4 p-4 text-[#787676] hover:text-[#2f2e2e] transition-colors">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-medium">Log Out</span>
          </button>
        </div>
      </section>

      {/* Signature Footer Logo */}
      <div className="flex flex-col items-center justify-center opacity-20 py-8">
        <p className="font-headline font-black text-2xl tracking-tighter">FitCheck.</p>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Personal Stylist AI v2.4</p>
      </div>
    </main>
  );
}

const MOCK_PROFILE: Profile = {
  id: '1',
  name: 'Alex Rivera',
  vibe: 'DARK ACADEMIA MEETS STREETWEAR',
  icons: 'Jacob Elordi',
  go_to_combo: 'Oversized hoodie + cargos',
  fav_color: 'Stealth Black',
  ai_boldness: 33,
  location: 'Chicago, IL',
  avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGQO1wRC5_QvOu0E6tgDOpj2nmH6YPSonFOTA4jVVp2F7VYqDMM6mnAMQly3U1vozPMrL5ZJ4PF1ZN3zba2bhG7cRH9FBOzAuHFCBgnfre2xaOnE32hg9WP18l2K7g8nYMR_ymIofEohRU34XQLauN_MBbcEcSFBzE3yBC5oME8Cn9_CyIfWXyfOWQeH4RdlfQETNx3NAxi47s07QQspkOqLUsjEin0oMtkUEFNIkyRM7n8ap4vlY5qOu05uChOmY2YcKNldwPIA',
};

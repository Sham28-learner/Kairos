'use client'

import { StoryCard } from '@/components/StoryCard';
import Link from 'next/link';
import { useState } from 'react';
import { getStoryList } from '@/lib/stories';

const ALL_STORIES = getStoryList();

const DISCOVERY_ITEMS = [
  { id: 'e10', title: 'Sati Survives the Assault', storyId: '4', storyTitle: 'The Immortals of Meluha', author: 'VedicDreamer' },
  { id: 'e16', title: 'Kali Redeemed', storyId: '6', storyTitle: 'The Immortals of Kalki', author: 'YugaCycler' },
  { id: 'e21', title: 'Elizabeth Refuses Again', storyId: '8', storyTitle: 'Pride and Prejudice', author: 'RegencyRebel' },
  { id: 'e25', title: 'Penelope\'s Own Odyssey', storyId: '10', storyTitle: 'The Odyssey', author: 'AegeanVoice' },
];

export default function Home() {
  const [sortMode, setSortMode] = useState<'trending' | 'recent'>('trending');

  const sortedStories = [...ALL_STORIES].sort((a, b) => {
    if (sortMode === 'trending') return b.ending_count - a.ending_count;
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  return (
    <main className="relative min-h-screen bg-[#0F172A] selection:bg-sky-500/30">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent" />

      {/* Hero */}
      <header className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 mb-8 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-200">The Future of Narrative</span>
        </div>

        <h1 className="font-serif text-6xl font-black tracking-tight text-white md:text-8xl lg:leading-[1.1]">
          Rewrite the <br />
          <span className="text-glow bg-gradient-to-r from-sky-400 via-white to-amber-500 bg-clip-text text-transparent italic underline decoration-sky-500/20">Final Chapter.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl font-sans text-lg leading-relaxed text-slate-400 md:text-xl">
          A high-performance sanctuary for literary architects. <br className="hidden md:block" />
          Deconstruct canon. Branch destiny. Inscribe your legacy.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="relative group w-full max-w-md">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-sky-500 to-amber-500 opacity-25 blur transition duration-1000 group-hover:opacity-50" />
            <input
              type="text"
              placeholder="Search the narrative archives..."
              className="relative w-full rounded-full border border-white/10 bg-slate-900 px-8 py-5 font-sans text-lg text-white shadow-2xl focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
          <Link href="/login" className="flex items-center justify-center h-[62px] min-w-[160px] rounded-full bg-white font-black text-slate-950 shadow-xl transition-all hover:scale-105 hover:bg-sky-400 active:scale-95">
            Get Started
          </Link>
        </div>
      </header>

      {/* Great Archives */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 border-l-4 border-sky-500 pl-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-4xl font-black text-white md:text-5xl">The Great Archives</h2>
            <p className="mt-2 font-sans text-sm font-bold text-slate-500 uppercase tracking-widest">Select a masterpiece to begin branching</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setSortMode('trending')} className={`rounded px-4 py-2 text-xs font-black uppercase tracking-widest transition-all ${sortMode === 'trending' ? 'text-sky-400 bg-sky-500/10' : 'text-slate-500 hover:text-white'}`}>
              Trending
            </button>
            <button onClick={() => setSortMode('recent')} className={`rounded px-4 py-2 text-xs font-black uppercase tracking-widest transition-all ${sortMode === 'recent' ? 'text-sky-400 bg-sky-500/10' : 'text-slate-500 hover:text-white'}`}>
              Recent
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Carousel */}
        <div className="relative group/carousel">
          {/* Left Arrow */}
          <button
            onClick={() => { const el = document.getElementById('story-carousel'); if (el) el.scrollBy({ left: -400, behavior: 'smooth' }); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 h-12 w-12 rounded-full bg-slate-900/90 border border-white/10 text-white flex items-center justify-center shadow-xl hover:bg-sky-500 transition-all opacity-0 group-hover/carousel:opacity-100 backdrop-blur-md"
          >
            ←
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => { const el = document.getElementById('story-carousel'); if (el) el.scrollBy({ left: 400, behavior: 'smooth' }); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 h-12 w-12 rounded-full bg-slate-900/90 border border-white/10 text-white flex items-center justify-center shadow-xl hover:bg-sky-500 transition-all opacity-0 group-hover/carousel:opacity-100 backdrop-blur-md"
          >
            →
          </button>

          {/* Gradient Fade Edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0F172A] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0F172A] to-transparent z-10" />

          <div
            id="story-carousel"
            className="flex gap-8 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {sortedStories.map(story => (
              <div key={story.id} className="snap-start flex-shrink-0 w-[calc(33.333%-1.4rem)]" style={{ minWidth: '320px' }}>
                <StoryCard story={story} />
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-6 gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Scroll for more</span>
            <span className="text-sky-400 animate-pulse">→</span>
          </div>
        </div>
      </section>

      {/* Discovery Batch */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24 mb-24 rounded-[3rem] bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-white/5 backdrop-blur-2xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-4xl font-black text-white">The Discovery Batch</h2>
          <p className="mt-2 font-black uppercase tracking-[0.3em] text-amber-500 text-[10px]">Rising Voices • Guaranteed Visibility</p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {DISCOVERY_ITEMS.map(item => (
            <Link key={item.id} href={`/stories/${item.storyId}`} className="group cursor-pointer rounded-2xl bg-white/5 p-6 border border-white/5 hover:bg-white/10 transition-all block">
              <div className="mb-4 h-1 w-12 bg-sky-500 group-hover:w-full transition-all duration-500" />
              <h4 className="font-serif text-lg font-bold text-white mb-1 group-hover:text-glow">{item.title}</h4>
              <p className="text-[10px] font-bold text-slate-500">{item.storyTitle}</p>
              <p className="text-[10px] font-bold text-amber-500/60 mt-1">by {item.author}</p>
              <span className="mt-6 block text-[10px] font-black uppercase tracking-widest text-sky-400 opacity-0 group-hover:opacity-100 transition-all">View Branch →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-slate-950/50 py-12 text-slate-400 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 flex flex-col items-center justify-between gap-8 md:flex-row">
          <Link href="/" className="font-serif text-3xl font-black text-white italic tracking-tighter">Kairos.</Link>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest">
            <Link href="/" className="hover:text-sky-400">The Archives</Link>
            <Link href="/profile" className="hover:text-sky-400">Profile</Link>
            <Link href="/login" className="hover:text-sky-400">Sign In</Link>
          </div>
          <p className="text-[10px] font-bold opacity-30">© 2026 Kairos. Rewrite the Ending.</p>
        </div>
      </footer>
    </main>
  );
}

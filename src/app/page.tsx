import { StoryCard } from '@/components/StoryCard';

const SAMPLE_STORIES = [
  {
    id: '1',
    title: 'Romeo & Juliet',
    author: 'William Shakespeare',
    canon_summary: 'The tragic tale of two star-crossed lovers whose deaths ultimately reconcile their feuding families.',
    cover_url: null,
    ending_count: 142
  },
  {
    id: '2',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    canon_summary: 'Self-made millionaire Jay Gatsby falls in a tragic attempt to win back his former lover Daisy Buchanan.',
    cover_url: null,
    ending_count: 85
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    canon_summary: 'Winston Smith rebels against Big Brother only to be crushed and ultimately broken into loving him.',
    cover_url: null,
    ending_count: 67
  }
];

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0F172A] selection:bg-sky-500/30">
      {/* Modern Grid Background */}
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent" />

      {/* Hero Section */}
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
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-sky-500 to-amber-500 opacity-25 blur transition duration-1000 group-hover:opacity-50 group-hover:duration-200" />
            <input
              type="text"
              placeholder="Search the narrative archives..."
              className="relative w-full rounded-full border border-white/10 bg-slate-900 px-8 py-5 font-sans text-lg text-white shadow-2xl focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
          <button className="h-[62px] min-w-[160px] rounded-full bg-white font-black text-slate-950 shadow-xl transition-all hover:scale-105 hover:bg-sky-400 active:scale-95">
            Get Started
          </button>
        </div>
      </header>

      {/* Featured Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 border-l-4 border-sky-500 pl-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-4xl font-black text-white md:text-5xl">The Great Archives</h2>
            <p className="mt-2 font-sans text-sm font-bold text-slate-500 uppercase tracking-widest">Select a masterpiece to begin branching</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded px-4 py-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-500/10">Trending</button>
            <button className="rounded px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white">Recent</button>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_STORIES.map(story => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* The Discovery Batch - Modernized */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24 mb-24 rounded-[3rem] bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-white/5 backdrop-blur-2xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-4xl font-black text-white">The Discovery Batch</h2>
          <p className="mt-2 font-black uppercase tracking-[0.3em] text-amber-500 text-[10px]">Rising Voices • Guaranteed Visibility</p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="group cursor-pointer rounded-2xl bg-white/5 p-6 border border-white/5 hover:bg-white/10 transition-all">
              <div className="mb-4 h-1 w-12 bg-sky-500 group-hover:w-full transition-all duration-500" />
              <h4 className="font-serif text-lg font-bold text-white mb-1">Timeline Drift #{i}</h4>
              <p className="text-[10px] font-bold text-slate-500">Romeo & Juliet</p>
              <button className="mt-6 text-[10px] font-black uppercase tracking-widest text-sky-400 opacity-0 group-hover:opacity-100 transition-all">View Branch →</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-slate-950/50 py-12 text-slate-400 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="font-serif text-3xl font-black text-white italic tracking-tighter">AEC.</div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest">
            <span className="cursor-pointer hover:text-sky-400">The Archives</span>
            <span className="cursor-pointer hover:text-sky-400">Reputation Rules</span>
            <span className="cursor-pointer hover:text-sky-400">Legal Ethics</span>
          </div>
          <p className="text-[10px] font-bold opacity-30">© 2026 Alternate Ending Creator. Build for the Curios.</p>
        </div>
      </footer>
    </main>
  );
}

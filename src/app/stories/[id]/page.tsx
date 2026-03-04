import { NarrativeTree } from '@/components/NarrativeTree';
import Link from 'next/link';

export default function StoryPage({ params }: { params: { id: string } }) {
    const story = {
        id: params.id,
        title: 'Romeo & Juliet',
        author: 'William Shakespeare',
        canon_summary: 'In the fair city of Verona, two star-crossed lovers from feuding families take their own lives, bringing a tragic end to their parents\' strife.',
        canon_ending_full: 'Seeing Romeo dead, Juliet takes his dagger and kills herself. The Friar explains the tragedy to the Prince, and the Capulets and Montagues finally end their feud in mutual grief.',
    };

    return (
        <div className="min-h-screen bg-[#0F172A] text-slate-200">
            {/* Cinemagraphic Backdrop */}
            <div className="absolute top-0 h-[600px] w-full bg-gradient-to-b from-sky-500/10 via-transparent to-transparent opacity-40" />
            <div className="absolute top-0 h-[600px] w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50" />

            {/* Global Nav-like Breadcrumbs */}
            <nav className="relative z-20 mx-auto max-w-7xl px-8 py-10 font-sans text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
                <Link href="/" className="hover:text-sky-400">Library</Link>
                <span className="mx-4">/</span>
                <span className="text-sky-400">{story.title}</span>
            </nav>

            {/* Premium Story Header */}
            <header className="relative z-10 mx-auto max-w-7xl px-8 pb-20 pt-10">
                <div className="flex flex-col gap-16 lg:flex-row lg:items-center">
                    <div className="flex-1">
                        <h1 className="font-serif text-6xl font-black text-white md:text-8xl tracking-tighter lg:leading-[1]">
                            {story.title}
                        </h1>
                        <p className="mt-4 font-serif text-3xl italic text-sky-400 opacity-60">
                            by {story.author}
                        </p>

                        <div className="mt-12 rounded-[2rem] glass-morphism p-10 shadow-2xl">
                            <div className="mb-6 flex items-center gap-4">
                                <div className="h-px flex-1 bg-white/10" />
                                <h3 className="font-black text-[10px] uppercase tracking-[0.4em] text-amber-500">The Canon Path</h3>
                                <div className="h-px flex-1 bg-white/10" />
                            </div>
                            <p className="font-serif text-2xl leading-relaxed text-slate-100 italic opacity-90 first-letter:text-5xl first-letter:font-black first-letter:text-sky-400 first-letter:float-left first-letter:mr-4">
                                "{story.canon_ending_full}"
                            </p>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/3">
                        <div className="relative group mx-auto aspect-[3/4] w-full max-w-[320px] rounded-3xl bg-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(56,189,248,0.2)]">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-sky-500/20" />
                            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                                <span className="font-serif text-4xl font-black text-white underline decoration-sky-500/40">
                                    {story.title}
                                </span>
                            </div>
                            {/* Floating particles or decorative elements */}
                            <div className="absolute top-10 right-10 h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
                            <div className="absolute bottom-20 left-12 h-1 w-1 rounded-full bg-amber-500 blur-sm" />
                        </div>
                    </div>
                </div>
            </header>

            {/* High-Performance Narrative exploration */}
            <section className="relative z-10 mx-auto mt-24 max-w-7xl px-8">
                <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <h2 className="font-serif text-5xl font-black text-white">Narrative Flows</h2>
                        <p className="mt-2 font-black uppercase tracking-[0.3em] text-slate-500 text-[10px]">Navigate the divergence. Select a node to expand destiny.</p>
                    </div>
                    <Link href={`/stories/${story.id}/branch`} className="group relative overflow-hidden rounded-full bg-sky-500 px-10 py-5 font-black text-slate-950 shadow-xl transition-all hover:scale-105 hover:shadow-sky-500/50">
                        <span className="relative z-10">Inscribe Alternate Branch</span>
                        <div className="absolute inset-0 -translate-x-full bg-white opacity-20 transition-transform group-hover:translate-x-0" />
                    </Link>
                </div>

                <NarrativeTree />
            </section>

            {/* Featured Endings Feed - Modernized */}
            <section className="relative z-10 mx-auto mt-48 max-w-7xl px-8 pb-32">
                <div className="mb-16 flex items-center gap-8">
                    <h2 className="font-serif text-4xl font-black text-white whitespace-nowrap">Popular Divergences</h2>
                    <div className="h-px w-full bg-white/5" />
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {[1, 2].map(i => (
                        <div key={i} className="group cursor-pointer rounded-3xl glass-morphism p-10 transition-all hover:bg-white/5 hover:-translate-y-2 border border-white/5">
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-400 mb-2 block">Variation #{i}</span>
                                    <h4 className="font-serif text-3xl font-black text-white group-hover:text-glow">The Secret Peace treaty</h4>
                                    <p className="mt-1 text-xs font-bold text-slate-500 underline decoration-sky-500/30">Submitted by Author_{i} • 2 days ago</p>
                                </div>
                                <div className="flex flex-col items-center glass-morphism rounded-2xl px-4 py-2">
                                    <span className="text-xl font-black text-amber-500">+{42 * i}</span>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Votes</span>
                                </div>
                            </div>
                            <p className="font-sans text-lg leading-relaxed text-slate-300 opacity-60 group-hover:opacity-100 transition-opacity">
                                "The letter never reached Romeo, but a secondary messenger arrived just in time to stop the poison. The Capulets and Montagues were forced to confront their love in the light of day..."
                            </p>
                            <div className="mt-10 flex gap-4">
                                <button className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400 group-hover:underline">Read Full Account</button>
                                <button className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 group-hover:text-amber-500">Branch this thread</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

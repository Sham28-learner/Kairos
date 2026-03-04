'use client'

import { NarrativeTree } from '@/components/NarrativeTree';
import Link from 'next/link';
import { use, useState, useEffect, useCallback } from 'react';
import { getStory } from '@/lib/stories';

export default function StoryPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const story = getStory(id);

    // localStorage-backed voting
    const [votes, setVotes] = useState<Record<string, number>>(() =>
        Object.fromEntries(story.endings.map(e => [e.id, e.votes]))
    );
    const [votedFor, setVotedFor] = useState<Set<string>>(new Set());
    const [selectedEnding, setSelectedEnding] = useState<string | null>(null);
    const [showCanon, setShowCanon] = useState(false);

    // Load persisted votes from localStorage on mount
    useEffect(() => {
        try {
            const savedVotes = localStorage.getItem(`kairos-votes-${id}`);
            const savedVotedFor = localStorage.getItem(`kairos-voted-${id}`);
            if (savedVotes) setVotes(JSON.parse(savedVotes));
            if (savedVotedFor) setVotedFor(new Set(JSON.parse(savedVotedFor)));
        } catch { /* ignore */ }
    }, [id]);

    const handleVote = useCallback((endingId: string) => {
        if (votedFor.has(endingId)) return;
        const newVotes = { ...votes, [endingId]: (votes[endingId] || 0) + 1 };
        const newVotedFor = new Set(votedFor);
        newVotedFor.add(endingId);
        setVotes(newVotes);
        setVotedFor(newVotedFor);
        // Persist to localStorage
        localStorage.setItem(`kairos-votes-${id}`, JSON.stringify(newVotes));
        localStorage.setItem(`kairos-voted-${id}`, JSON.stringify([...newVotedFor]));
    }, [votes, votedFor, id]);

    const activeEnding = selectedEnding ? story.endings.find(e => e.id === selectedEnding) : null;

    return (
        <div className="min-h-screen bg-[#0F172A] text-slate-200">
            <div className="absolute top-0 h-[600px] w-full bg-gradient-to-b from-sky-500/10 via-transparent to-transparent opacity-40" />

            {/* Breadcrumbs */}
            <nav className="relative z-20 mx-auto max-w-7xl px-8 py-10 font-sans text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
                <Link href="/" className="hover:text-sky-400 transition-all">Library</Link>
                <span className="mx-4">/</span>
                <span className="text-sky-400">{story.title}</span>
            </nav>

            {/* Story Header */}
            <header className="relative z-10 mx-auto max-w-7xl px-8 pb-20 pt-4">
                <div className="flex flex-col gap-16 lg:flex-row lg:items-center">
                    <div className="flex-1">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 mb-4 block">{story.genre}</span>
                        <h1 className="font-serif text-6xl font-black text-white md:text-8xl tracking-tighter lg:leading-[1]">{story.title}</h1>
                        <p className="mt-4 font-serif text-3xl italic text-sky-400 opacity-60">by {story.author}</p>

                        {/* Canon Ending Card - Clickable */}
                        <button onClick={() => setShowCanon(!showCanon)} className="w-full text-left mt-12 rounded-[2rem] glass-morphism p-10 shadow-2xl transition-all hover:border-sky-500/30 group cursor-pointer">
                            <div className="mb-6 flex items-center gap-4">
                                <div className="h-px flex-1 bg-white/10" />
                                <h3 className="font-black text-[10px] uppercase tracking-[0.4em] text-amber-500">The Canon Path — {showCanon ? 'Click to Collapse' : 'Click to Expand'}</h3>
                                <div className="h-px flex-1 bg-white/10" />
                            </div>
                            {showCanon ? (
                                <p className="font-serif text-2xl leading-relaxed text-slate-100 italic opacity-90 first-letter:text-5xl first-letter:font-black first-letter:text-sky-400 first-letter:float-left first-letter:mr-4">
                                    &ldquo;{story.canon_ending_full}&rdquo;
                                </p>
                            ) : (
                                <p className="font-serif text-lg leading-relaxed text-slate-400 italic opacity-60">
                                    {story.canon_summary} <span className="text-sky-400 not-italic text-sm">[Click to read full canon ending]</span>
                                </p>
                            )}
                        </button>
                    </div>

                    <div className="w-full lg:w-1/3">
                        <div className="relative group mx-auto aspect-[3/4] w-full max-w-[320px] rounded-3xl bg-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden transition-all hover:scale-105">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-sky-500/20" />
                            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                                <span className="font-serif text-4xl font-black text-white underline decoration-sky-500/40">{story.title}</span>
                            </div>
                            <div className="absolute top-10 right-10 h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Selected Ending Detail Panel */}
            {activeEnding && (
                <section className="relative z-10 mx-auto max-w-7xl px-8 mb-16">
                    <div className="rounded-[2rem] glass-morphism p-10 border border-sky-500/20 shadow-[0_0_40px_rgba(56,189,248,0.1)]">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400 block mb-2">Selected Divergence</span>
                                <h3 className="font-serif text-3xl font-black text-white text-glow">{activeEnding.title}</h3>
                                <p className="text-xs font-bold text-slate-500 mt-1">by {activeEnding.author} • {activeEnding.createdAt}</p>
                            </div>
                            <button onClick={() => setSelectedEnding(null)} className="text-slate-500 hover:text-white text-2xl transition-all">✕</button>
                        </div>
                        <p className="font-serif text-xl leading-relaxed text-slate-300 italic mb-6">&ldquo;{activeEnding.content}&rdquo;</p>
                        <div className="flex items-center justify-between border-t border-white/5 pt-6 flex-wrap gap-4">
                            <div className="p-4 rounded-xl border border-sky-500/20 bg-sky-500/5 flex-1 min-w-[200px]">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400 block mb-1">The Primary Spark</span>
                                <p className="font-serif italic text-sm text-slate-300">&ldquo;{activeEnding.sparkNote}&rdquo;</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => handleVote(activeEnding.id)}
                                    disabled={votedFor.has(activeEnding.id)}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-black text-sm transition-all ${votedFor.has(activeEnding.id) ? 'bg-amber-500/20 text-amber-500 cursor-default' : 'bg-white/5 text-white hover:bg-amber-500 hover:text-slate-950 hover:scale-105'}`}
                                >
                                    ▲ {votes[activeEnding.id] || 0}
                                </button>
                                <Link href={`/stories/${story.id}/branch`} className="px-6 py-3 rounded-full bg-sky-500 text-slate-950 font-black text-sm hover:scale-105 transition-all">
                                    Branch This
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Narrative Tree */}
            <section className="relative z-10 mx-auto mt-12 max-w-7xl px-8">
                <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <h2 className="font-serif text-5xl font-black text-white">Narrative Flows</h2>
                        <p className="mt-2 font-black uppercase tracking-[0.3em] text-slate-500 text-[10px]">Click a node to read its divergence.</p>
                    </div>
                    <Link href={`/stories/${story.id}/branch`} className="group relative overflow-hidden rounded-full bg-sky-500 px-10 py-5 font-black text-slate-950 shadow-xl transition-all hover:scale-105">
                        <span className="relative z-10">Inscribe Alternate Branch</span>
                    </Link>
                </div>
                <NarrativeTree endings={story.endings} onSelectNode={setSelectedEnding} selectedNodeId={selectedEnding} />
            </section>

            {/* Popular Divergences */}
            <section className="relative z-10 mx-auto mt-32 max-w-7xl px-8 pb-32">
                <div className="mb-16 flex items-center gap-8">
                    <h2 className="font-serif text-4xl font-black text-white whitespace-nowrap">Popular Divergences</h2>
                    <div className="h-px w-full bg-white/5" />
                </div>
                <div className="grid gap-8 md:grid-cols-2">
                    {story.endings.slice(0, 4).map(ending => (
                        <div key={ending.id} className="group rounded-3xl glass-morphism p-10 transition-all hover:bg-white/5 hover:-translate-y-2 border border-white/5">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex-1">
                                    <button onClick={() => setSelectedEnding(ending.id)} className="text-left">
                                        <h4 className="font-serif text-2xl font-black text-white group-hover:text-glow cursor-pointer">{ending.title}</h4>
                                    </button>
                                    <p className="mt-1 text-xs font-bold text-slate-500">by {ending.author} • {ending.createdAt}</p>
                                </div>
                                <button
                                    onClick={() => handleVote(ending.id)}
                                    disabled={votedFor.has(ending.id)}
                                    className={`flex flex-col items-center rounded-2xl px-4 py-3 transition-all cursor-pointer ${votedFor.has(ending.id) ? 'glass-morphism text-amber-500' : 'glass-morphism hover:bg-amber-500/20'}`}
                                >
                                    <span className="text-lg font-black">▲ {votes[ending.id]}</span>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{votedFor.has(ending.id) ? 'Voted' : 'Vote'}</span>
                                </button>
                            </div>
                            <p className="font-sans text-base leading-relaxed text-slate-300 opacity-60 group-hover:opacity-100 transition-opacity line-clamp-3">
                                &ldquo;{ending.content}&rdquo;
                            </p>
                            <div className="mt-8 flex gap-4">
                                <button onClick={() => setSelectedEnding(ending.id)} className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400 hover:underline cursor-pointer">Read Full Account</button>
                                <Link href={`/stories/${story.id}/branch`} className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-amber-500">Branch This Thread</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

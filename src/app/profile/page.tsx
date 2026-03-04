'use client'

import { ReputationScore } from '@/components/Gamification'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface Draft {
    key: string
    storyTitle: string
    title: string
    content: string
    sparkNote: string
    savedAt: string
}

interface PublishedBranch {
    id: string
    storyId: string
    storyTitle: string
    title: string
    content: string
    sparkNote: string
    publishedAt: string
}

export default function ProfilePage() {
    const [drafts, setDrafts] = useState<Draft[]>([])
    const [published, setPublished] = useState<PublishedBranch[]>([])

    const mockUser = {
        username: 'QuillMaster_99',
        bio: 'Dedicated to finding the happy ending in every tragedy. Shakespeare enthusiast.',
        reputation: 1250,
        endingsWritten: published.length + 12, // adding base mock data for showcase
        branchesSpawned: 45
    }

    useEffect(() => {
        const loadedDrafts: Draft[] = []
        const loadedPublished: PublishedBranch[] = []

        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i)
                if (key && key.startsWith('kairos-draft-')) {
                    const storyTitleStr = key.replace('kairos-draft-', '').replace(/-/g, ' ')
                    const data = JSON.parse(localStorage.getItem(key) || '{}')
                    loadedDrafts.push({
                        key,
                        storyTitle: storyTitleStr.charAt(0).toUpperCase() + storyTitleStr.slice(1),
                        title: data.title || 'Untitled Draft',
                        content: data.content || '',
                        sparkNote: data.sparkNote || '',
                        savedAt: data.savedAt || new Date().toISOString()
                    })
                }
            }

            const publishedData = localStorage.getItem('kairos-published-branches')
            if (publishedData) {
                loadedPublished.push(...JSON.parse(publishedData))
            }

        } catch (e) {
            console.error('Error loading local storage data', e)
        }

        // Sort descending by date
        setDrafts(loadedDrafts.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()))
        setPublished(loadedPublished.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()))

    }, [])

    return (
        <div className="min-h-screen bg-[#0F172A] relative overflow-hidden">
            <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-sky-500/5 blur-[120px]" />
            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-4xl px-6 py-32">
                <header className="flex flex-col md:flex-row items-center gap-12 mb-20">
                    <div className="relative h-40 w-40 rounded-full bg-gradient-to-br from-sky-500/20 to-sky-400/5 border-2 border-sky-500/30 shadow-[0_0_40px_rgba(56,189,248,0.15)] flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-sky-500/20 to-transparent" />
                        <span className="text-6xl font-serif font-black text-sky-400 relative z-10">{mockUser.username[0]}</span>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="font-serif text-6xl font-black text-white tracking-tight mb-4">{mockUser.username}</h1>
                        <p className="font-sans text-lg text-slate-400 opacity-80 mb-8 max-w-xl leading-relaxed">{mockUser.bio}</p>

                        <div className="flex justify-center md:justify-start gap-12 border-t border-white/5 pt-8">
                            <div className="text-center group">
                                <p className="text-4xl font-black text-white group-hover:text-glow transition-all">{mockUser.endingsWritten}</p>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 mt-2">Endings</p>
                            </div>
                            <div className="text-center group">
                                <p className="text-4xl font-black text-white group-hover:text-glow transition-all">{mockUser.branchesSpawned}</p>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 mt-2">Branches</p>
                            </div>
                            <div className="text-center group">
                                <p className="text-4xl font-black text-white group-hover:text-glow transition-all">{drafts.length}</p>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-2">Drafts</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="grid md:grid-cols-12 gap-12">
                    <div className="md:col-span-8 space-y-16">
                        {/* Published Bibliography */}
                        <section>
                            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
                                <h2 className="font-serif text-3xl font-black text-white">Published Bibliography</h2>
                                <span className="bg-sky-500/20 text-sky-400 py-1 px-3 rounded-full text-xs font-black uppercase tracking-widest">{published.length}</span>
                            </div>

                            {published.length === 0 ? (
                                <div className="p-12 text-center rounded-[2rem] glass-morphism border border-white/5">
                                    <p className="text-slate-500 font-serif italic text-lg mb-4">No published branches yet.</p>
                                    <Link href="/" className="inline-block px-8 py-4 rounded-full bg-white/5 text-sky-400 text-xs font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all border border-white/10">Explore the Archives</Link>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {published.map(pub => (
                                        <div key={pub.id} className="block p-8 rounded-[2rem] glass-morphism hover:bg-white/5 hover:-translate-y-1 transition-all group border border-white/5">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 block mb-2">Variation on {pub.storyTitle}</span>
                                                    <h4 className="font-serif font-black text-2xl text-white group-hover:text-glow">{pub.title}</h4>
                                                </div>
                                                <Link href={`/stories/${pub.storyId}`} className="shrink-0 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-sky-400 hover:bg-sky-500 hover:text-slate-950 transition-all opacity-0 group-hover:opacity-100">
                                                    View Story
                                                </Link>
                                            </div>
                                            <p className="font-serif text-slate-300 italic opacity-80 leading-relaxed mb-6 line-clamp-3">&ldquo;{pub.content}&rdquo;</p>
                                            <div className="flex gap-4 border-t border-white/5 pt-4">
                                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-900/50 px-3 py-1.5 rounded-md">Spark: {pub.sparkNote || 'N/A'}</span>
                                                <span className="text-[10px] font-bold text-slate-600 px-3 py-1.5">{new Date(pub.publishedAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Saved Drafts */}
                        <section>
                            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
                                <h2 className="font-serif text-3xl font-black text-white opacity-60">Works in Progress</h2>
                                <span className="bg-white/10 text-slate-400 py-1 px-3 rounded-full text-xs font-black uppercase tracking-widest">{drafts.length}</span>
                            </div>

                            {drafts.length === 0 ? (
                                <div className="p-8 text-center rounded-[2rem] glass-morphism border border-white/5 opacity-50">
                                    <p className="text-slate-500 font-serif italic text-sm">No drafts currently saved.</p>
                                </div>
                            ) : (
                                <div className="grid gap-6">
                                    {drafts.map(draft => {
                                        // Attempt to find story ID by name locally
                                        // A bit hacky but works for demo linking
                                        let matchedStoryId = '1';
                                        if (draft.key.includes('meluha')) matchedStoryId = '4';
                                        else if (draft.key.includes('ikshvaku')) matchedStoryId = '5';

                                        return (
                                            <Link href={`/stories/${matchedStoryId}/branch`} key={draft.key} className="block p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-dashed border-white/10 group">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400">Draft for {draft.storyTitle}</span>
                                                    <span className="text-xs text-slate-500 font-bold">{new Date(draft.savedAt).toLocaleDateString()}</span>
                                                </div>
                                                <h4 className="font-serif font-black text-xl text-white mb-2 group-hover:text-glow">{draft.title}</h4>
                                                <p className="font-serif text-slate-400 italic text-sm line-clamp-2">&ldquo;{draft.content || '...'}&rdquo;</p>
                                            </Link>
                                        )
                                    })}
                                </div>
                            )}
                        </section>
                    </div>

                    <div className="md:col-span-4">
                        <div className="sticky top-32">
                            <h2 className="font-serif text-2xl font-bold text-white mb-8 border-b border-white/5 pb-4">Author Standing</h2>
                            <ReputationScore score={mockUser.reputation} />

                            <div className="mt-8 p-6 rounded-2xl glass-morphism border border-white/5">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4">Storage Diagnostics</h3>
                                <ul className="space-y-2 text-xs text-slate-500 font-mono">
                                    <li className="flex justify-between"><span>Published Buffer:</span><span className="text-sky-400">{published.length}</span></li>
                                    <li className="flex justify-between"><span>Draft Buffer:</span><span className="text-sky-400">{drafts.length}</span></li>
                                    <li className="flex justify-between"><span>Persistence:</span><span className="text-emerald-400">localStorage</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

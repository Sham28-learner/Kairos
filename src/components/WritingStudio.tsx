'use client'

import React, { useState, useEffect } from 'react'

interface WritingStudioProps {
    storyTitle: string
    parentEndingTitle: string
    onSave: (content: string, title: string, sparkNote: string) => void
}

export const WritingStudio: React.FC<WritingStudioProps> = ({ storyTitle, parentEndingTitle, onSave }) => {
    const draftKey = `kairos-draft-${storyTitle.replace(/\s+/g, '-').toLowerCase()}`
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [sparkNote, setSparkNote] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [published, setPublished] = useState(false)
    const [draftSaved, setDraftSaved] = useState(false)

    // Load draft from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(draftKey)
            if (saved) {
                const draft = JSON.parse(saved)
                setTitle(draft.title || '')
                setContent(draft.content || '')
                setSparkNote(draft.sparkNote || '')
            }
        } catch { /* ignore */ }
    }, [draftKey])

    const handleSaveDraft = () => {
        localStorage.setItem(draftKey, JSON.stringify({ title, content, sparkNote, savedAt: new Date().toISOString() }))
        setDraftSaved(true)
        setTimeout(() => setDraftSaved(false), 3000)
    }

    const handlePublish = (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim() || !content.trim()) return
        setIsSubmitting(true)
        setTimeout(() => {
            onSave(content, title, sparkNote)
            // Clear draft after publish
            localStorage.removeItem(draftKey)
            setPublished(true)
            setIsSubmitting(false)
        }, 1500)
    }

    if (published) {
        return (
            <div className="relative mx-auto max-w-5xl rounded-[3rem] p-16 glass-morphism shadow-2xl overflow-hidden text-center">
                <div className="absolute top-0 right-0 h-96 w-96 bg-sky-500/5 blur-[100px] pointer-events-none" />
                <div className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-sky-500/10 border border-sky-500/20">
                    <span className="text-5xl">✓</span>
                </div>
                <h2 className="font-serif text-5xl font-black text-white mb-4">Branch Inscribed!</h2>
                <p className="text-slate-400 text-lg mb-2">Your divergence &ldquo;<span className="text-sky-400">{title}</span>&rdquo; has been published to the archives.</p>
                <p className="text-sm text-slate-500">It will appear in the Narrative Tree and Popular Divergences sections.</p>
                <div className="mt-12 flex justify-center gap-4">
                    <button onClick={() => { setPublished(false); setTitle(''); setContent(''); setSparkNote(''); }} className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">
                        Write Another
                    </button>
                    <button onClick={() => window.history.back()} className="rounded-full bg-sky-500 px-8 py-4 text-sm font-black text-slate-950 hover:scale-105 transition-all">
                        Return to Story
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="relative mx-auto max-w-5xl rounded-[3rem] p-12 glass-morphism shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 h-96 w-96 bg-sky-500/5 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-96 w-96 bg-amber-500/5 blur-[100px] pointer-events-none" />

            <header className="relative z-10 mb-16 border-l-4 border-sky-500 pl-8">
                <h2 className="font-serif text-5xl font-black text-white">Inscribe the Divergence</h2>
                <p className="mt-2 font-black text-[10px] uppercase tracking-[0.4em] text-slate-500">
                    Branching from: <span className="text-sky-400">{parentEndingTitle}</span> • <span className="text-slate-200">{storyTitle}</span>
                </p>
            </header>

            <form onSubmit={handlePublish} className="relative z-10 space-y-12">
                {/* Title Input */}
                <div className="group">
                    <label className="block font-black text-[10px] uppercase tracking-[0.3em] text-amber-500 mb-4 ml-2">Variation Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Name your timeline..."
                        className="w-full rounded-2xl border border-white/5 bg-slate-900/60 p-8 font-serif text-3xl font-black text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all placeholder:opacity-20"
                        required
                    />
                </div>

                {/* Content */}
                <div className="group">
                    <label className="block font-black text-[10px] uppercase tracking-[0.3em] text-amber-500 mb-4 ml-2">The Narrative</label>
                    <div className="relative">
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Begin your creative subversion..."
                            className="h-[500px] w-full rounded-3xl border border-white/5 bg-slate-900/40 p-10 font-serif text-xl leading-relaxed text-slate-200 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all placeholder:opacity-20"
                            required
                        />
                        <div className="absolute bottom-6 right-8 flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                            <span className="flex items-center gap-1"><span className="h-1 w-1 bg-sky-400 rounded-full" /> Markdown Ready</span>
                            <span>{content.split(/\s+/).filter(Boolean).length} Words</span>
                        </div>
                    </div>
                </div>

                {/* Spark Note */}
                <div className="group">
                    <label className="block font-black text-[10px] uppercase tracking-[0.3em] text-sky-400 mb-4 ml-2">The Primary Spark</label>
                    <p className="mb-4 text-xs font-bold text-slate-500 italic opacity-60 ml-2">Where does the canon break? (Max 150 chars)</p>
                    <input
                        type="text"
                        value={sparkNote}
                        onChange={(e) => setSparkNote(e.target.value.slice(0, 150))}
                        placeholder="e.g., Juliet wakes up five minutes earlier than expected."
                        className="w-full rounded-full border border-white/5 bg-slate-900/80 p-6 font-sans text-sm font-bold text-sky-400 focus:border-sky-500 focus:outline-none transition-all placeholder:opacity-30"
                    />
                </div>

                {/* Actions */}
                <div className="flex flex-col md:flex-row gap-6 pt-12">
                    <button
                        type="submit"
                        disabled={isSubmitting || !title.trim() || !content.trim()}
                        className="relative flex-1 group overflow-hidden rounded-full bg-white p-6 font-black text-slate-950 shadow-2xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                        <span className="relative z-10 text-xl tracking-tight">
                            {isSubmitting ? 'Inscribing Into Archives...' : 'Finalize & Publish Branch'}
                        </span>
                        <div className="absolute inset-0 -translate-x-full bg-sky-400 transition-transform duration-500 group-hover:translate-x-0" />
                    </button>

                    <button
                        type="button"
                        onClick={handleSaveDraft}
                        className={`rounded-full border px-10 py-6 text-sm font-black uppercase tracking-widest transition-all ${draftSaved ? 'border-sky-500/30 bg-sky-500/10 text-sky-400' : 'border-white/5 bg-white/5 text-slate-500 hover:bg-white/10 hover:text-white'}`}
                    >
                        {draftSaved ? '✓ Draft Saved!' : 'Save Draft'}
                    </button>
                </div>
            </form>
        </div>
    )
}

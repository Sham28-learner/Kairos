'use client'

import React, { useState } from 'react'

interface WritingStudioProps {
    storyTitle: string
    parentEndingTitle: string
    onSave: (content: string, title: string, sparkNote: string) => void
}

export const WritingStudio: React.FC<WritingStudioProps> = ({ storyTitle, parentEndingTitle, onSave }) => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [sparkNote, setSparkNote] = useState('')
    const [isSubmiting, setIsSubmitting] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setTimeout(() => {
            onSave(content, title, sparkNote)
            setIsSubmitting(false)
        }, 1000)
    }

    return (
        <div className="relative mx-auto max-w-5xl rounded-[3rem] p-12 glass-morphism shadow-2xl overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 h-96 w-96 bg-sky-500/5 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-96 w-96 bg-amber-500/5 blur-[100px] pointer-events-none" />

            <header className="relative z-10 mb-16 border-l-4 border-sky-500 pl-8">
                <h2 className="font-serif text-5xl font-black text-white">Inscribe the Divergence</h2>
                <p className="mt-2 font-black text-[10px] uppercase tracking-[0.4em] text-slate-500">
                    Branching from: <span className="text-sky-400">{parentEndingTitle}</span> • <span className="text-slate-200">{storyTitle}</span>
                </p>
            </header>

            <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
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

                {/* Markdown Content */}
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

                {/* Spark Note - Divergence Point */}
                <div className="group">
                    <label className="block font-black text-[10px] uppercase tracking-[0.3em] text-sky-400 mb-4 ml-2">The Primary Spark</label>
                    <p className="mb-4 text-xs font-bold text-slate-500 italic opacity-60 ml-2 italic">Where does the canon break? (Max 150 chars)</p>
                    <input
                        type="text"
                        value={sparkNote}
                        onChange={(e) => setSparkNote(e.target.value.slice(0, 150))}
                        placeholder="e.g., Juliet wakes up five minutes earlier than expected."
                        className="w-full rounded-full border border-white/5 bg-slate-900/80 p-6 font-sans text-sm font-bold text-sky-400 focus:border-sky-500 focus:outline-none transition-all placeholder:opacity-30"
                    />
                </div>

                {/* Navigation / Actions */}
                <div className="flex flex-col md:flex-row gap-6 pt-12">
                    <button
                        type="submit"
                        disabled={isSubmiting}
                        className="relative flex-1 group overflow-hidden rounded-full bg-white p-6 font-black text-slate-950 shadow-2xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                        <span className="relative z-10 text-xl tracking-tight">
                            {isSubmiting ? 'Inscribing Into Archives...' : 'Finalize & Publish Branch'}
                        </span>
                        <div className="absolute inset-0 -translate-x-full bg-sky-400 transition-transform duration-500 group-hover:translate-x-0" />
                    </button>

                    <button type="button" className="rounded-full border border-white/5 bg-white/5 px-10 py-6 text-sm font-black uppercase tracking-widest text-slate-500 hover:bg-white/10 hover:text-white transition-all">
                        Save Draft
                    </button>
                </div>
            </form>
        </div>
    )
}

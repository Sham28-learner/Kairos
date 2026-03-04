'use client'

import React from 'react'

interface ComparisonViewProps {
    canonSummary: string
    alternateEnding: {
        title: string
        content: string
        sparkNote: string
        author: string
    }
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ canonSummary, alternateEnding }) => {
    return (
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-px rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5">
            {/* Canon Side - The Anchor */}
            <div className="relative group p-12 bg-slate-900/60 backdrop-blur-3xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-white/10" />
                <div className="mb-12 flex items-center justify-between">
                    <span className="px-4 py-1.5 bg-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] rounded-full border border-white/5">Original Canon</span>
                    <span className="font-serif text-sm italic opacity-30 text-white">Verona Archives</span>
                </div>
                <div className="prose prose-invert max-w-none">
                    <p className="font-serif text-2xl leading-relaxed text-slate-400 group-hover:text-slate-200 transition-colors">
                        {canonSummary}
                    </p>
                </div>
                {/* Subtle Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900 to-transparent opacity-50" />
            </div>

            {/* Alternate Side - The Shift */}
            <div className="relative p-12 bg-[#0F172A] overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-sky-500/50" />
                <div className="absolute -inset-1 rounded-[3rem] bg-sky-500/5 blur-[50px] pointer-events-none" />

                <div className="mb-12 flex items-center justify-between relative z-10">
                    <span className="px-4 py-1.5 bg-sky-500/20 text-sky-400 text-[10px] font-black uppercase tracking-[0.4em] rounded-full border border-sky-500/20">Branch Reality</span>
                    <div className="flex flex-col items-end">
                        <span className="font-serif font-black text-amber-500 text-lg group-hover:text-glow">by {alternateEnding.author}</span>
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Master Architect</span>
                    </div>
                </div>

                <h3 className="relative z-10 font-serif text-5xl font-black text-white mb-10 leading-tight">
                    {alternateEnding.title}
                </h3>

                <div className="relative z-10 prose prose-invert max-w-none mb-16">
                    <p className="font-serif text-2xl leading-relaxed text-slate-200 group-hover:text-glow">
                        {alternateEnding.content}
                    </p>
                </div>

                {/* Divergence Point Highlight */}
                <div className="relative z-10 p-8 rounded-[2rem] border border-sky-500/20 bg-sky-500/5 backdrop-blur-md">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
                        <h4 className="font-black text-[10px] uppercase tracking-[0.5em] text-sky-400">The Primary Divergence</h4>
                    </div>
                    <p className="font-serif italic text-lg text-slate-300">
                        "{alternateEnding.sparkNote}"
                    </p>
                </div>

                {/* Modern Accent Circle */}
                <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-sky-500/5 blur-[80px]" />
            </div>
        </div>
    )
}

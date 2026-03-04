'use client'

import React from 'react'

interface NarrativeNode {
    id: string
    title: string
    author: string
    parent_id: string | null
    children: NarrativeNode[]
}

const MOCK_TREE: NarrativeNode = {
    id: 'canon',
    title: 'Canonical Ending',
    author: 'William Shakespeare',
    parent_id: null,
    children: [
        {
            id: 'branch-1',
            title: 'The Letter Arrives',
            author: 'AEC_Master',
            parent_id: 'canon',
            children: [
                {
                    id: 'branch-1-1',
                    title: 'The Secret Reunion',
                    author: 'TwistWriter',
                    parent_id: 'branch-1',
                    children: []
                },
                {
                    id: 'branch-1-2',
                    title: 'A False Hope',
                    author: 'TragedyLover',
                    parent_id: 'branch-1',
                    children: []
                }
            ]
        },
        {
            id: 'branch-2',
            title: 'A Glimpse of Morning',
            author: 'PoetGhost',
            parent_id: 'canon',
            children: []
        }
    ]
}

export const NarrativeTree: React.FC = () => {
    return (
        <div className="relative h-[600px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/50 backdrop-blur-xl p-12 shadow-2xl transition-all hover:border-sky-500/20">
            <div className="absolute top-8 left-8 z-10 border-l-2 border-sky-500 pl-4">
                <h3 className="font-serif text-2xl font-black text-white tracking-tight">Timeline Architecture</h3>
                <p className="font-black text-[10px] text-sky-400 uppercase tracking-[0.3em] opacity-80">Interactive Multiverse Explorer</p>
            </div>

            {/* Modern SVG Canvas */}
            <div className="flex h-full w-full items-center justify-center pt-12">
                <div className="flex flex-col items-center">
                    {/* Root node - The Canon */}
                    <div className="relative group cursor-pointer">
                        <div className="absolute -inset-2 rounded-full bg-sky-500/30 blur opacity-75 group-hover:opacity-100 transition duration-500" />
                        <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 border-white/20 bg-slate-950 text-center shadow-2xl transition-all group-hover:scale-110 group-hover:border-sky-500">
                            <span className="text-[10px] font-black uppercase tracking-widest text-sky-400 mb-2">The Genesis</span>
                            <span className="px-4 font-serif text-lg font-black leading-tight text-white">{MOCK_TREE.title}</span>
                        </div>
                    </div>

                    {/* Branching Lines (SVG) */}
                    <svg className="h-24 w-full overflow-visible pointer-events-none">
                        <path
                            d="M 50% 0 L 50% 50 L 0% 50 L 0% 100 M 100% 50 L 100% 100"
                            stroke="url(#line-gradient)"
                            strokeWidth="2"
                            fill="none"
                            className="opacity-30"
                        />
                        <defs>
                            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#38BDF8" stopOpacity="1" />
                                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Children nodes - Branches */}
                    <div className="flex gap-24 mt-4">
                        {MOCK_TREE.children.map(child => (
                            <div key={child.id} className="group relative cursor-pointer">
                                <div className="absolute -inset-1 rounded-2xl bg-sky-500/20 blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500" />
                                <div className="relative z-10 rounded-2xl border border-white/10 bg-slate-900/80 p-6 backdrop-blur-md shadow-lg group-hover:border-sky-500/50 group-hover:-translate-y-2">
                                    <p className="font-serif text-lg font-bold text-white mb-1 group-hover:text-glow">{child.title}</p>
                                    <p className="font-sans text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-amber-500">by {child.author}</p>
                                    <p className="mt-4 text-[10px] font-black text-sky-400 opacity-60">5+ Branches Spawned</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* HUD Elements */}
            <div className="absolute bottom-10 right-10 flex gap-4">
                <button className="h-10 w-10 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-sky-400 hover:bg-sky-500 hover:text-white transition-all">
                    <span className="text-xl">+</span>
                </button>
                <button className="h-10 w-10 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-sky-400 hover:bg-sky-500 hover:text-white transition-all">
                    <span className="text-xl">↺</span>
                </button>
            </div>

            {/* Grid Pattern Overlay */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{ backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>
    )
}

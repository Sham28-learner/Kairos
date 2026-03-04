'use client'

import React from 'react'

interface Ending {
    id: string
    title: string
    author: string
    parentId: string | null
}

interface NarrativeTreeProps {
    endings: Ending[]
    onSelectNode: (id: string) => void
    selectedNodeId: string | null
}

export const NarrativeTree: React.FC<NarrativeTreeProps> = ({ endings, onSelectNode, selectedNodeId }) => {
    const rootEndings = endings.filter(e => e.parentId === null)
    const childEndings = (parentId: string) => endings.filter(e => e.parentId === parentId)

    return (
        <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/50 backdrop-blur-xl p-8 md:p-12 shadow-2xl transition-all hover:border-sky-500/20">
            <div className="absolute top-8 left-8 z-10 border-l-2 border-sky-500 pl-4">
                <h3 className="font-serif text-2xl font-black text-white tracking-tight">Timeline Architecture</h3>
                <p className="font-black text-[10px] text-sky-400 uppercase tracking-[0.3em] opacity-80">Click a node to expand</p>
            </div>

            <div className="flex w-full items-start justify-center pt-16 pb-8 overflow-x-auto">
                <div className="flex flex-col items-center min-w-[600px]">
                    {/* Root node - The Canon */}
                    <div className="relative group cursor-pointer" onClick={() => onSelectNode(rootEndings[0]?.id || '')}>
                        <div className={`absolute -inset-2 rounded-full blur transition duration-500 ${selectedNodeId === null ? 'bg-sky-500/30 opacity-75' : 'bg-sky-500/20 opacity-50'}`} />
                        <div className={`relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 bg-slate-950 text-center shadow-2xl transition-all group-hover:scale-110 group-hover:border-sky-500 ${selectedNodeId === null ? 'border-sky-500/60' : 'border-white/20'}`}>
                            <span className="text-[10px] font-black uppercase tracking-widest text-sky-400 mb-1">Genesis</span>
                            <span className="px-3 font-serif text-sm font-black leading-tight text-white">Canon Ending</span>
                        </div>
                    </div>

                    {/* Connecting lines */}
                    <div className="relative h-16 w-full flex items-center justify-center">
                        <div className="absolute h-full w-px bg-gradient-to-b from-sky-500/60 to-sky-500/10 left-1/2" />
                        {rootEndings.length > 1 && (
                            <div className="absolute bottom-0 h-px bg-sky-500/20" style={{ width: `${Math.min(rootEndings.length * 200, 600)}px`, left: '50%', transform: 'translateX(-50%)' }} />
                        )}
                    </div>

                    {/* Root-level branch nodes */}
                    <div className="flex gap-6 flex-wrap justify-center">
                        {rootEndings.map(ending => (
                            <div key={ending.id} className="flex flex-col items-center">
                                <button
                                    onClick={() => onSelectNode(ending.id)}
                                    className={`group relative cursor-pointer text-left transition-all`}
                                >
                                    <div className={`absolute -inset-1 rounded-2xl blur-sm transition-all duration-500 ${selectedNodeId === ending.id ? 'bg-sky-500/30 opacity-100' : 'bg-sky-500/20 opacity-0 group-hover:opacity-100'}`} />
                                    <div className={`relative z-10 rounded-2xl border bg-slate-900/80 p-5 backdrop-blur-md shadow-lg transition-all group-hover:-translate-y-1 w-48 ${selectedNodeId === ending.id ? 'border-sky-500 shadow-sky-500/20' : 'border-white/10 group-hover:border-sky-500/50'}`}>
                                        <p className="font-serif text-base font-bold text-white mb-1 group-hover:text-glow leading-tight">{ending.title}</p>
                                        <p className="font-sans text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-amber-500">by {ending.author}</p>
                                        {childEndings(ending.id).length > 0 && (
                                            <p className="mt-3 text-[10px] font-black text-sky-400 opacity-60">{childEndings(ending.id).length} sub-branches</p>
                                        )}
                                    </div>
                                </button>

                                {/* Sub-branches */}
                                {childEndings(ending.id).length > 0 && (
                                    <>
                                        <div className="h-8 w-px bg-gradient-to-b from-sky-500/30 to-sky-500/5" />
                                        <div className="flex gap-4">
                                            {childEndings(ending.id).map(child => (
                                                <button
                                                    key={child.id}
                                                    onClick={() => onSelectNode(child.id)}
                                                    className={`group relative cursor-pointer text-left transition-all`}
                                                >
                                                    <div className={`absolute -inset-1 rounded-xl blur-sm transition-all duration-500 ${selectedNodeId === child.id ? 'bg-amber-500/20 opacity-100' : 'opacity-0 group-hover:opacity-100 bg-amber-500/10'}`} />
                                                    <div className={`relative z-10 rounded-xl border bg-slate-900/60 p-4 backdrop-blur-md w-40 transition-all group-hover:-translate-y-1 ${selectedNodeId === child.id ? 'border-amber-500/50 shadow-amber-500/10' : 'border-white/5 group-hover:border-amber-500/30'}`}>
                                                        <p className="font-serif text-sm font-bold text-white leading-tight">{child.title}</p>
                                                        <p className="font-sans text-[9px] font-black uppercase tracking-widest text-slate-500 mt-1">by {child.author}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid background */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{ backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>
    )
}

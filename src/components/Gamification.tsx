'use client'

import React from 'react'

interface BadgeProps {
    name: string
    icon: string
    description: string
    earned: boolean
}

export const Badge: React.FC<BadgeProps> = ({ name, icon, description, earned }) => {
    return (
        <div className={`group relative flex items-center justify-center p-4 rounded-full border-2 transition-all ${earned ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'border-white/10 opacity-30 grayscale'}`}>
            <span className="text-2xl">{icon}</span>

            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 hidden group-hover:block w-36 bg-slate-900 text-white text-[10px] p-3 rounded-xl shadow-2xl text-center font-sans border border-white/10">
                <strong className="text-amber-500 block mb-1">{name}</strong>
                <span className="text-slate-400">{description}</span>
            </div>
        </div>
    )
}

export const ReputationScore: React.FC<{ score: number }> = ({ score }) => {
    return (
        <div className="flex flex-col items-center p-8 glass-morphism rounded-2xl">
            <span className="text-5xl font-serif font-black text-white text-glow">{score}</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 mt-2">Gilded Feather Points</span>

            <div className="mt-6 flex gap-3">
                <Badge name="Inkwell" icon="🖋️" description="First ending published" earned={score > 0} />
                <Badge name="Architect" icon="🏗️" description="Created a 5-node thread" earned={score > 500} />
                <Badge name="Rebel" icon="🔥" description="Most radical divergence" earned={score > 1000} />
            </div>
        </div>
    )
}

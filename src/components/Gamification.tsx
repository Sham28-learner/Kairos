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
        <div className={`group relative flex items-center justify-center p-4 rounded-full border-2 transition-all ${earned ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-gray-200 opacity-30 grayscale'}`}>
            <span className="text-2xl">{icon}</span>

            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 hidden group-hover:block w-32 bg-[#1A2B3C] text-[#FCF5E5] text-[10px] p-2 rounded shadow-lg text-center font-sans uppercase tracking-tight">
                <strong>{name}</strong><br />
                {description}
            </div>
        </div>
    )
}

export const ReputationScore: React.FC<{ score: number }> = ({ score }) => {
    return (
        <div className="flex flex-col items-center p-6 bg-white border border-[#1A2B3C]/10 rounded-2xl shadow-sm">
            <span className="text-4xl font-serif font-black text-[#1A2B3C]">{score}</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mt-1">Literary Reputation</span>

            <div className="mt-4 flex gap-2">
                <Badge name="Inkwell" icon="🖋️" description="First ending published" earned={score > 0} />
                <Badge name="Architect" icon="🏗️" description="Created a 5-node thread" earned={score > 500} />
                <Badge name="Rebel" icon="🔥" description="Most radical divergence" earned={score > 1000} />
            </div>
        </div>
    )
}

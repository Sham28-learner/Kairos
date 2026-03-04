import React from 'react';
import Link from 'next/link';

interface StoryCardProps {
    story: {
        id: string;
        title: string;
        author: string;
        canon_summary: string;
        cover_url: string | null;
        ending_count: number;
    };
}

export const StoryCard: React.FC<StoryCardProps> = ({ story }) => {
    return (
        <Link href={`/stories/${story.id}`} className="block group relative flex flex-col overflow-hidden rounded-2xl glass-morphism transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)]">
            {/* Glow Effect */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-500 to-amber-500 opacity-0 blur transition duration-500 group-hover:opacity-20" />

            {/* Content Container */}
            <div className="relative flex h-full flex-col bg-slate-900/40 backdrop-blur-xl">
                <div className="aspect-[16/9] w-full overflow-hidden">
                    {story.cover_url ? (
                        <img
                            src={story.cover_url}
                            alt={story.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-center">
                            <span className="font-serif text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-sky-100">
                                {story.title}
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Classic Literature</span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                            {story.ending_count} Branches
                        </span>
                    </div>

                    <h3 className="mb-1 font-serif text-2xl font-bold text-white group-hover:text-glow">
                        {story.title}
                    </h3>
                    <p className="mb-4 font-sans text-xs font-semibold text-slate-400 underline decoration-sky-500/30">
                        by {story.author}
                    </p>

                    <p className="mb-6 line-clamp-2 font-sans text-sm leading-relaxed text-slate-300 opacity-80">
                        {story.canon_summary}
                    </p>

                    <footer className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                        <span className="relative overflow-hidden rounded-full bg-white/5 px-6 py-2 text-xs font-bold text-white transition-all group-hover:bg-sky-500 group-hover:text-slate-900">
                            Explore Threads →
                        </span>
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-6 w-6 rounded-full border-2 border-slate-900 bg-slate-800" title="Recent Contributor" />
                            ))}
                        </div>
                    </footer>
                </div>
            </div>
        </Link>
    );
};

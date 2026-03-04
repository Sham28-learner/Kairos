'use client';

import { WritingStudio } from '@/components/WritingStudio';
import Link from 'next/link';
import { use } from 'react';
import { getStory } from '@/lib/stories';

export default function BranchPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const story = getStory(id);

    const handleSave = (content: string, title: string, sparkNote: string) => {
        try {
            const publishedKey = "kairos-published-branches";
            const existing = localStorage.getItem(publishedKey);
            const branches = existing ? JSON.parse(existing) : [];
            branches.push({
                id: Date.now().toString(),
                storyId: id,
                storyTitle: story.title,
                title,
                content,
                sparkNote,
                publishedAt: new Date().toISOString()
            });
            localStorage.setItem(publishedKey, JSON.stringify(branches));
        } catch (e) {
            console.error("Failed to save branch", e);
        }
        console.log('Saving Branch:', { content, title, sparkNote, storyId: id });
    }

    return (
        <div className="min-h-screen bg-[#0F172A] px-6 py-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-sky-500/5 blur-[120px]" />
            <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-4xl">
                <nav className="mb-12 font-sans text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                    <Link href="/" className="hover:text-sky-400 transition-all">Library</Link>
                    <span className="mx-3">/</span>
                    <Link href={`/stories/${id}`} className="hover:text-sky-400 transition-all">{story.title}</Link>
                    <span className="mx-3">/</span>
                    <span className="text-sky-400">New Branch</span>
                </nav>

                <WritingStudio
                    storyTitle={story.title}
                    parentEndingTitle="Canonical Ending"
                    onSave={handleSave}
                />

                <aside className="mt-12 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 text-slate-400 italic font-serif text-sm backdrop-blur-md">
                    <strong className="block mb-2 not-italic text-amber-500 font-sans text-[10px] font-black uppercase tracking-widest">
                        Fair Use &amp; Originality Reminder
                    </strong>
                    Your alternate ending should be at least 90% original text. While derived from canonical themes, the specific prose and plot shifts must be your own creative work.
                </aside>
            </div>
        </div>
    );
}

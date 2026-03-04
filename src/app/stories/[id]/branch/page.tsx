import { WritingStudio } from '@/components/WritingStudio';

export default function BranchPage({ params }: { params: { id: string } }) {
    // In a real app, we would fetch the story and parent ending metadata here
    const mockContext = {
        storyTitle: 'Romeo & Juliet',
        parentEndingTitle: 'Canonical Ending',
    };

    const handleSave = (content: string, title: string, sparkNote: string) => {
        console.log('Saving Branch:', { content, title, sparkNote });
        // This will connect to Supabase later
        alert('Narrative Inscribed! Return to Story page.');
    }

    return (
        <div className="min-h-screen bg-[#FDFCF0] px-6 py-12 text-[#1A2B3C]">
            <div className="mx-auto max-w-4xl">
                <nav className="mb-12 font-sans text-sm opacity-60">
                    <span>Library / {mockContext.storyTitle} / </span>
                    <span className="font-bold">New Branch</span>
                </nav>

                <WritingStudio
                    storyTitle={mockContext.storyTitle}
                    parentEndingTitle={mockContext.parentEndingTitle}
                    onSave={handleSave}
                />

                <aside className="mt-12 rounded-xl border border-dashed border-[#D4AF37] p-6 text-[#1A2B3C]/60 italic font-serif text-sm">
                    <strong className="block mb-2 not-italic text-[#D4AF37] font-sans text-xs uppercase tracking-widest">
                        Fair Use & Originality Reminder
                    </strong>
                    Your alternate ending should be at least 90% original text. While derived from canonical themes, the specific prose and plot shifts must be your own creative work. Avoid using large blocks of text from the source material.
                </aside>
            </div>
        </div>
    );
}

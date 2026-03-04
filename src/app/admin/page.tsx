import { ModeratorDashboard } from '@/components/ModeratorDashboard';

export default function AdminPage() {
    return (
        <div className="min-h-screen bg-[#FDFCF0] py-24 px-6">
            <div className="mx-auto max-w-4xl">
                <nav className="mb-12 font-sans text-xs font-bold uppercase tracking-widest opacity-40">
                    Dashboard / Moderator Control
                </nav>

                <ModeratorDashboard />

                <aside className="mt-12 p-8 bg-[#1A2B3C] text-[#FCF5E5] rounded-2xl shadow-xl">
                    <h3 className="font-serif text-xl font-bold mb-4">Moderation Guidelines</h3>
                    <ul className="list-disc list-inside font-sans text-sm space-y-2 opacity-80">
                        <li>Reject content containing explicit NSFW or excessive profanity.</li>
                        <li>Flag potential AI-generated gibberish or spam.</li>
                        <li>Prioritize high-reputation user reports.</li>
                        <li>Encourage constructive, alternate-ending focused discourse.</li>
                    </ul>
                </aside>
            </div>
        </div>
    )
}

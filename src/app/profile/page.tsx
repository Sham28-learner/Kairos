import { ReputationScore } from '@/components/Gamification';

export default function ProfilePage() {
    const mockUser = {
        username: 'QuillMaster_99',
        bio: 'Dedicated to finding the happy ending in every tragedy. Shakespeare enthusiast.',
        reputation: 1250,
        endingsWritten: 12,
        branchesSpawned: 45
    }

    return (
        <div className="min-h-screen bg-[#FDFCF0] py-24 px-6 text-[#1A2B3C]">
            <div className="mx-auto max-w-3xl">
                <header className="flex flex-col md:flex-row items-center gap-12 mb-16">
                    <div className="h-32 w-32 rounded-full bg-gradient-to-br from-[#1A2B3C] to-[#2C3E50] border-4 border-[#D4AF37] shadow-xl flex items-center justify-center">
                        <span className="text-4xl font-serif font-black text-[#FCF5E5]">{mockUser.username[0]}</span>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="font-serif text-5xl font-black mb-2">{mockUser.username}</h1>
                        <p className="font-serif italic text-lg opacity-60 mb-6">{mockUser.bio}</p>

                        <div className="flex justify-center md:justify-start gap-8 border-t border-[#1A2B3C]/10 pt-6">
                            <div className="text-center">
                                <p className="text-2xl font-black text-[#1A2B3C]">{mockUser.endingsWritten}</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Endings</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-black text-[#1A2B3C]">{mockUser.branchesSpawned}</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Branches</p>
                            </div>
                        </div>
                    </div>
                </header>

                <section className="mb-16">
                    <h2 className="font-serif text-2xl font-bold mb-8 border-b-2 border-[#1A2B3C]/5 pb-4">Author Standing</h2>
                    <ReputationScore score={mockUser.reputation} />
                </section>

                <section>
                    <h2 className="font-serif text-2xl font-bold mb-8 border-b-2 border-[#1A2B3C]/5 pb-4">Bibliography</h2>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="p-6 rounded-xl bg-white border border-[#1A2B3C]/5 shadow-sm hover:border-[#D4AF37]/30 transition-all">
                                <h4 className="font-serif font-bold text-xl mb-1">Variation on Romeo & Juliet #{i}</h4>
                                <p className="text-xs italic opacity-40">Published 3 months ago • 24 Branches Spawned</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

import { AuthUI } from '@/components/AuthUI';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-[#FDFCF0] flex flex-col items-center justify-center px-6">
            <div className="absolute top-12 font-serif text-4xl font-black text-[#1A2B3C]">AEC</div>
            <AuthUI />
            <p className="mt-12 text-xs opacity-40 font-bold uppercase tracking-widest max-w-xs text-center">
                By signing in, you agree to our Terms of Creative Collaboration and Copyright Guidelines.
            </p>
        </div>
    );
}

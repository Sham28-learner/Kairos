import { AuthUI } from '@/components/AuthUI';
import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center px-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent" />
            <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-sky-500/5 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px]" />

            <div className="relative z-10 w-full max-w-lg">
                <AuthUI />

                {/* Sign Up / Toggle Section */}
                <div className="mt-8 text-center space-y-4">
                    <p className="text-sm text-slate-500">
                        New to the Archives?{' '}
                        <span className="font-bold text-sky-400 cursor-pointer hover:underline">
                            Enter your email above — we&apos;ll create your account automatically.
                        </span>
                    </p>
                    <div className="flex items-center gap-4 justify-center">
                        <div className="h-px flex-1 bg-white/5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">or</span>
                        <div className="h-px flex-1 bg-white/5" />
                    </div>
                    <Link
                        href="/"
                        className="inline-block text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all"
                    >
                        ← Back to Archives
                    </Link>
                </div>

                <p className="mt-12 text-[10px] opacity-30 font-bold uppercase tracking-widest text-center text-slate-500">
                    By signing in, you agree to our Terms of Creative Collaboration and Copyright Guidelines.
                </p>
            </div>
        </div>
    );
}

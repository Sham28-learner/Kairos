'use client'

import React, { useState } from 'react'
import { supabase } from '@/lib/supabase'

export const AuthUI: React.FC = () => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: window.location.origin,
            },
        })

        if (error) {
            setMessage(`Error: ${error.message}`)
        } else {
            setMessage('Check your email for the magic link!')
        }
        setLoading(false)
    }

    return (
        <div className="relative flex flex-col items-center justify-center p-12 glass-morphism rounded-[3rem] shadow-[0_0_100px_rgba(56,189,248,0.1)] border border-white/10 max-w-lg w-full overflow-hidden">
            {/* Visual Accents */}
            <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-sky-500/10 blur-[60px]" />
            <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-amber-500/5 blur-[60px]" />

            <div className="relative z-10 text-center mb-12">
                <h2 className="font-serif text-5xl font-black mb-4 text-white tracking-tight">Access the Archives</h2>
                <p className="font-sans text-sm font-bold text-slate-400 uppercase tracking-widest opacity-60">Authentication Required for Authors</p>
            </div>

            <form onSubmit={handleLogin} className="relative z-10 w-full space-y-6">
                <div className="group">
                    <input
                        type="email"
                        placeholder="quill@literary.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-8 py-6 rounded-2xl border border-white/10 bg-slate-900/60 transition-all focus:border-sky-500 focus:outline-none font-serif text-xl text-white placeholder:opacity-20"
                        required
                    />
                </div>
                <button
                    disabled={loading}
                    className="group relative w-full py-6 bg-white text-slate-950 font-black text-xl rounded-2xl shadow-2xl transition-all hover:scale-[1.02] hover:bg-sky-400 active:scale-95 disabled:opacity-50 overflow-hidden"
                >
                    <span className="relative z-10">{loading ? 'Sending Magic Link...' : 'Send Magic Link'}</span>
                    <div className="absolute inset-0 -translate-x-full bg-sky-400 transition-transform duration-500 group-hover:translate-x-0" />
                </button>
            </form>

            {message && (
                <div className="relative z-10 mt-8 p-4 rounded-xl border border-sky-500/20 bg-sky-500/5 text-center">
                    <p className="text-xs font-black uppercase tracking-widest text-sky-400">{message}</p>
                </div>
            )}

            <div className="mt-12 pt-8 border-t border-white/5 w-full text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Secure • Passwordless • Permanent</p>
            </div>
        </div>
    )
}

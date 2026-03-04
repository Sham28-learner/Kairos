'use client'

import React, { useState } from 'react'
import { loginWithEmailAndPassword } from '@/app/actions/auth'

export const AuthUI: React.FC = () => {
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [isError, setIsError] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')
        setIsError(false)

        const formData = new FormData(e.currentTarget)
        const email = formData.get('email') as string
        const password = formData.get('password') as string

        const cleanEmail = email?.trim().toLowerCase()

        if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            setMessage('Please enter a valid email address.')
            setIsError(true)
            setLoading(false)
            return
        }

        if (password.length < 6) {
            setMessage('Password must be at least 6 characters long.')
            setIsError(true)
            setLoading(false)
            return
        }

        try {
            const result = await loginWithEmailAndPassword(formData)

            if (result?.error) {
                setMessage(result.error)
                setIsError(true)
            } else if (result?.success) {
                setMessage(result.isNewUser ? 'Account created successfully! Redirecting...' : 'Welcome back! Redirecting...')
                setIsError(false)
                setTimeout(() => {
                    window.location.href = '/'
                }, 1500)
            }
        } catch {
            setMessage('Unable to connect to the server. Please try again.')
            setIsError(true)
        }
        setLoading(false)
    }

    return (
        <div className="relative flex flex-col items-center justify-center p-12 glass-morphism rounded-[3rem] shadow-[0_0_100px_rgba(56,189,248,0.1)] border border-white/10 max-w-lg w-full overflow-hidden">
            <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-sky-500/10 blur-[60px]" />
            <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-amber-500/5 blur-[60px]" />

            <div className="relative z-10 text-center mb-12">
                <h2 className="font-serif text-5xl font-black mb-4 text-white tracking-tight">Access the Archives</h2>
                <p className="font-sans text-sm font-bold text-slate-400 uppercase tracking-widest opacity-60">Credentials Authentication</p>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 w-full space-y-6">
                <div className="group">
                    <label className="block font-black text-[10px] uppercase tracking-[0.3em] text-amber-500 mb-3 ml-2">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="quill@literary.com"
                        className="w-full px-8 py-6 rounded-2xl border border-white/10 bg-slate-900/60 transition-all focus:border-sky-500 focus:outline-none font-sans text-lg text-white placeholder:opacity-30"
                        required
                    />
                </div>
                <div className="group">
                    <label className="block font-black text-[10px] uppercase tracking-[0.3em] text-amber-500 mb-3 ml-2">Secure Passcode</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        className="w-full px-8 py-6 rounded-2xl border border-white/10 bg-slate-900/60 transition-all focus:border-sky-500 focus:outline-none font-sans text-lg text-white placeholder:opacity-30 tracking-widest"
                        required
                    />
                </div>
                <button
                    disabled={loading}
                    className="group relative w-full py-6 bg-white text-slate-950 font-black text-xl rounded-2xl shadow-2xl transition-all hover:scale-[1.02] hover:bg-sky-400 active:scale-95 disabled:opacity-50 overflow-hidden mt-8"
                >
                    <span className="relative z-10">{loading ? 'Authenticating...' : 'Sign In or Create Account'}</span>
                    <div className="absolute inset-0 -translate-x-full bg-sky-400 transition-transform duration-500 group-hover:translate-x-0" />
                </button>
            </form>

            {message && (
                <div className={`relative z-10 mt-8 p-5 rounded-xl border w-full text-center ${isError ? 'border-red-500/20 bg-red-500/5' : 'border-sky-500/20 bg-sky-500/5'}`}>
                    <p className={`text-sm font-bold ${isError ? 'text-red-400' : 'text-sky-400'}`}>{message}</p>
                </div>
            )}

            <div className="relative z-10 mt-10 p-4 rounded-xl bg-white/5 border border-white/5 w-full text-center">
                <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-sky-400 font-bold">New Author?</span> Enter your desired email and a secure password. If the email doesn&apos;t exist, we will create your account automatically.
                </p>
            </div>
        </div>
    )
}

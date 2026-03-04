'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getSession, logout } from '@/app/actions/auth'

export const Navbar = () => {
    const pathname = usePathname()
    const isHome = pathname === '/'
    const [hasSession, setHasSession] = useState<boolean>(false)

    useEffect(() => {
        getSession().then(session => {
            setHasSession(!!session)
        })
    }, [pathname])

    const handleLogout = async () => {
        await logout()
        setHasSession(false)
        window.location.href = '/'
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 backdrop-blur-xl bg-[#0F172A]/80">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 group-hover:bg-sky-500/20 transition-all">
                        <span className="font-serif text-lg font-black text-sky-400">K</span>
                    </div>
                    <span className="font-serif text-xl font-black text-white tracking-tight">
                        Kairos<span className="text-sky-400">.</span>
                    </span>
                </Link>

                {/* Nav Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link
                        href="/"
                        className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-sky-400 ${isHome ? 'text-sky-400' : 'text-slate-500'
                            }`}
                    >
                        Archives
                    </Link>
                    {hasSession && (
                        <Link
                            href="/profile"
                            className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-sky-400 ${pathname === '/profile' ? 'text-sky-400' : 'text-slate-500'
                                }`}
                        >
                            Author Profile
                        </Link>
                    )}
                </div>

                {/* Auth Buttons */}
                <div className="flex items-center gap-3">
                    {hasSession ? (
                        <button
                            onClick={handleLogout}
                            className="rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-[11px] font-black uppercase tracking-[0.15em] text-slate-300 backdrop-blur-md transition-all hover:border-red-500/30 hover:text-white hover:bg-red-500/10"
                        >
                            Sign Out
                        </button>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-[11px] font-black uppercase tracking-[0.15em] text-slate-300 backdrop-blur-md transition-all hover:border-sky-500/30 hover:text-white hover:bg-white/10"
                            >
                                Log In
                            </Link>
                            <Link
                                href="/login"
                                className="rounded-full bg-sky-500 px-6 py-2.5 text-[11px] font-black uppercase tracking-[0.15em] text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:scale-105 hover:bg-sky-400 active:scale-95"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}

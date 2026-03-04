'use server'

import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

export async function loginWithEmailAndPassword(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
        return { error: 'Email and password are required' }
    }

    const cleanEmail = email.trim().toLowerCase()

    try {
        // Check if user exists
        const userRes = await db.query('SELECT * FROM users WHERE email = $1', [cleanEmail])
        const user = userRes.rows[0]

        let isNewUser = false

        if (!user) {
            // Create new user
            const hashedPw = await bcrypt.hash(password, 10)
            const insertRes = await db.query(
                'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
                [cleanEmail, hashedPw]
            )

            const newUserId = insertRes.rows[0].id
                // Set session cookie
                ; (await cookies()).set('kairos_session', newUserId, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    sameSite: 'lax',
                    maxAge: 60 * 60 * 24 * 30, // 30 days
                    path: '/'
                })
            isNewUser = true
        } else {
            // Existing user, verify password
            const pwMatch = await bcrypt.compare(password, user.password_hash)
            if (!pwMatch) {
                return { error: 'Invalid password. Please try again or create a new account with a different email.' }
            }

            // Set session cookie
            ; (await cookies()).set('kairos_session', user.id, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 30, // 30 days
                path: '/'
            })
        }

        return { success: true, isNewUser }
    } catch (error: any) {
        console.error('Login error:', error)
        return { error: 'Database connection failed. Please try again.' }
    }
}

export async function logout() {
    ; (await cookies()).delete('kairos_session')
    return { success: true }
}

export async function getSession() {
    const c = await cookies()
    return c.get('kairos_session')?.value || null
}

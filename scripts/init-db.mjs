
import { Pool } from 'pg'

const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres.siczlvhishuxbbvwhhkm:priyanshu26@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres',
    ssl: { rejectUnauthorized: false }
})

async function main() {
    try {
        await pool.query(`
      CREATE TABLE IF NOT EXISTS public.users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `)
        console.log('Successfully initialized users table in Postgres instance!')
    } catch (err) {
        console.error('Failed to create users table:', err)
    } finally {
        await pool.end()
    }
}

main()

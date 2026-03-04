import { Pool } from 'pg';

// Avoid creating multiple connection pools in development
declare global {
    var _dbPool: Pool | undefined;
}

let pool: Pool;

// The user provided the pooler string earlier
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.siczlvhishuxbbvwhhkm:priyanshu26@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres';

if (process.env.NODE_ENV === 'production') {
    pool = new Pool({
        connectionString,
        ssl: { rejectUnauthorized: false }
    });
} else {
    if (!global._dbPool) {
        global._dbPool = new Pool({
            connectionString,
            ssl: { rejectUnauthorized: false }
        });
    }
    pool = global._dbPool;
}

export const db = pool;

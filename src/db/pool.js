import pg from 'pg'
import env from '../config/env.js'

const pool = new pg.Pool({
    connectionString: env.databaseUrl
})

export default pool;
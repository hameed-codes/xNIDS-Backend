import bcrypt from 'bcrypt'
import pool from './pool.js'
import env from '../config/env.js'

const existing = await pool.query(
    'SELECT id FROM users WHERE username = $1 OR email = $2',
    [env.adminUsername, env.adminEmail]
);

if (existing.rows.length > 0) {
    console.log('Admin already exists, skipping');
} else {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12)

    await pool.query(
        'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4)',
        [env.adminUsername, env.adminEmail, passwordHash, 'admin']
    );
    console.log('Admin created');
}

await pool.end();
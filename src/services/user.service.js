import bcrypt from 'bcrypt'
import pool from '../db/pool.js'
import AppError from '../utils/AppError.js'

export const createUser = async ({ username, email, password, role }) => {
    const passwordHash = await bcrypt.hash(password, 12);

    try {
        const result = await pool.query(
            'INSERT INTO users(username, email, password_hash, role) VALUES ($1, $2, $3, $4)',
            [username, email, passwordHash, role]
        );

        return result.rows[0]

    } catch (err) {
        if (err.code === '23505') {
            throw new AppError('Username or email already exists', 409);
        }
        throw err;
    }
}
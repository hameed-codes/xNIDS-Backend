import pool from "../db/pool.js";
import AppError from "../utils/AppError.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import env from "../config/env.js";

export const loginUser = async (identifire, password) => {

    const result = await pool.query(
        'SELECT id, username, email, password_hash, role FROM users WHERE username = $1 OR email = $1',
        [identifire]
    );

    const user = result.rows[0];

    if (!user) {
        throw new AppError('Invalid credentials', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);


    if (!isMatch) {
        throw new AppError('Invalid credentials', 401);
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        env.jwtSecret,
        { expiresIn: env.jwtExpiresIn }
    )

    return {
        token,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        },
    };

}



export const getUserById = async (id) => {
    const result = await pool.query(
        'SELECT id, username, email, role FROM users WHERE id = $1',
        [id]
    );

    const user = result.rows[0];

    if (!user) {
        throw new AppError('User not found', 404);
    }

    return user;

}
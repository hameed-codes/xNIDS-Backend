import { Router } from "express";
import pool from "../db/pool.js";

const router = Router();

router.get('/', async (req, res)=> {
    await pool.query('SELECT 1');
    res.json({
        success: true,
        status: 'ok',
        uptime: process.uptime()
    });
})

export default router;
import * as authServices from '../services/auth.service.js'
import env from '../config/env.js'

export const login = async (req, res) => {
    const { identifier, password } = req.body;

    const { token, user } = await authServices.loginUser(identifier, password);

    res.cookie('token', token, {
        httpOnly: true,
        secure: env.nodeEnv == 'production',
        sameSite: 'lax',
        maxAge: 8 * 60 * 60 * 1000,
    });

    res.json({ success: true, data: user })
}

export const logout = async (req, res) => {

    res.clearCookie('token', {
        httpOnly: true,
        secure: env.nodeEnv == 'production',
        sameSite: 'lax'
    })

    res.json({
        success: true,
        message: 'Logged ut'
    })

}


export const me = async (req, res) => {
    const user = await authServices.getUserById(req.user.id)

    res.json({ success: true, data: user });
};
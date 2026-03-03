const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const userModel = require('../models/user');
const jwt = require('jsonwebtoken');

require('dotenv').config();

const redirectUri = process.env.GOOGLE_REDIRECT_URL
    || 'http://localhost:8000/auth/google/callback';

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    redirectUri
);

router.get('/google', (req, res) => {
    const url = client.generateAuthUrl({
        access_type: 'offline',
        prompt: 'consent',              // force refresh token each time
        scope: ['profile', 'email']
    });
    res.redirect(url);
});

router.get('/google/callback', async (req, res) => {
    const code = req.query.code;
    if (!code) {                       // defensive check
        return res.status(400).send('Missing code parameter');
    }

    try {
        const { tokens } = await client.getToken(code);
        client.setCredentials(tokens);

        const ticket = await client.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const payload = ticket.getPayload();

        let user = await userModel.findOne({ email: payload.email });
        if (!user) {
            user = await userModel.create({
                username: payload.name,
                fname: payload.given_name,
                lname: payload.family_name,
                email: payload.email,
                provider: 'google',
                googleId: payload.sub,
                googleImageURL: payload.picture
            });
        }

        const token = jwt.sign(
            { _id: user._id, email: user.email },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.redirect('/listnotebooks');
    } catch (err) {
        console.error('Google OAuth error:', err);
        res.redirect('/login');
    }
});

module.exports = router;
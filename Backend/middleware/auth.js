
import { clerkClient } from '@clerk/clerk-sdk-node';

export const protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            req.user = { id: 'guest', role: 'guest' };
            return next();
        }

        try {
            const session = await clerkClient.sessions.verifySession({
                sessionId: token,
                token
            });

            if (session) {
                const user = await clerkClient.users.getUser(session.userId);
                req.user = {
                    id: user.id,
                    role: user.publicMetadata?.role || 'user'
                };
            } else {
                req.user = { id: 'guest', role: 'guest' };
            }
        } catch (error) {
            console.error('Token verification error:', error);
            req.user = { id: 'guest', role: 'guest' };
        }

        next();
    } catch (error) {
        console.error('Auth error:', error);
        req.user = { id: 'guest', role: 'guest' };
        next();
    }
};

export const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({
            success: false,
            error: 'Not authorized as admin'
        });
    }
};
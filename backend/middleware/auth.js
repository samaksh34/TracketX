import jwt from 'jsonwebtoken';

export const auth = (req, res, next) => {
    try {
        const header = req.header('Authorization');
        if (!header) {
            return res.status(401).json({ message: 'No authorization header found' });
        }

        const token = header.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ message: 'No token found, authorization denied' });
        }

        const secret = process.env.JWT_SECRET || 'super_secret_key_expense_ai';
        const decoded = jwt.verify(token, secret);
        
        req.user = { id: decoded.id };
        next();
    } catch (error) {
        console.error('Auth middleware error:', error.message);
        return res.status(401).json({ message: 'Token is invalid or expired' });
    }
};

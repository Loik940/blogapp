import jwt from 'jsonwebtoken';

const authAdmin = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'Pas de jeton, autorisation refusée' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        if (decoded.role !== 'admin') {
            return res.status(403).json({ message: 'Accès refusé.' });
        }
        req.user = decoded;
        next();
    } catch (_error) {
        res.status(401).json({ message: 'Jeton non valide' });
    }
};

export default authAdmin;

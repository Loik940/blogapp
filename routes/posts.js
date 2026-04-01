import express from 'express';
import {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost,
    addComment,
    replyComment,
    deleteComment,
    deleteReply
} from '../controllers/postController.js';
import authAdmin from '../middleware/authAdmin.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Public Routes
router.get('/posts', getPosts);
router.get('/posts/:id', getPostById);
router.patch('/posts/:id/like', likePost);
router.post('/posts/:id/comments', addComment);
router.post('/posts/:id/comments/:commentId/reply', replyComment);

// Semi-protected routes (User own or Admin)
// We need a middleware that attempts to extract token but doesn't fail if missing, 
// to populate req.user for the controller to check admin status.
const optionalAuth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
            req.user = decoded;
        } catch (_e) {
            // Invalid token, just ignore and treat as guest
        }
    }
    next();
};

router.delete('/posts/:postId/comments/:commentId', optionalAuth, deleteComment);
router.delete('/posts/:postId/comments/:commentId/replies/:replyId', optionalAuth, deleteReply);


// Admin Routes
router.post('/admin/login', (req, res) => {
    // Simple hardcoded check as per plan
    const { password } = req.body;
    if (password === (process.env.ADMIN_PASSWORD || 'blogloik255')) {
        const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid password' });
    }
});

router.post('/posts', authAdmin, createPost);
router.patch('/posts/:id', authAdmin, updatePost);
router.delete('/posts/:id', authAdmin, deletePost);

export default router;

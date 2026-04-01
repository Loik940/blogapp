import Post from '../models/Post.js';

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
export const getPosts = async (req, res, next) => {
    try {
        const posts = await Post.find().sort({ date: -1 });
        res.json(posts);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single post
// @route   GET /api/posts/:id
// @access  Public
export const getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (post) {
            res.json(post);
        } else {
            res.status(404);
            throw new Error('Article non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Admin
export const createPost = async (req, res, next) => {
    try {
        const { title, excerpt, content, category, author, image, readTime } = req.body;
        const post = new Post({
            title,
            excerpt,
            content,
            category,
            author,
            image,
            readTime,
        });
        const createdPost = await post.save();
        res.status(201).json(createdPost);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a post
// @route   PATCH /api/posts/:id
// @access  Admin
export const updatePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (post) {
            Object.assign(post, req.body);
            const updatedPost = await post.save();
            res.json(updatedPost);
        } else {
            res.status(404);
            throw new Error('Article non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Admin
export const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (post) {
            await post.deleteOne();
            res.json({ message: 'Article supprimé' });
        } else {
            res.status(404);
            throw new Error('Article non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Like/Unlike a post
// @route   PATCH /api/posts/:id/like
// @access  Public
export const likePost = async (req, res, next) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            res.status(400);
            throw new Error('ID utilisateur requis');
        }

        const post = await Post.findById(req.params.id);
        if (!post) {
            res.status(404);
            throw new Error('Article non trouvé');
        }

        const isLiked = post.likedBy.includes(userId);

        if (isLiked) {
            post.likes = Math.max(0, post.likes - 1);
            post.likedBy = post.likedBy.filter((id) => id !== userId);
        } else {
            post.likes += 1;
            post.likedBy.push(userId);
        }

        const updatedPost = await post.save();
        res.json(updatedPost);
    } catch (error) {
        next(error);
    }
};

// @desc    Add a comment
// @route   POST /api/posts/:id/comments
// @access  Public
export const addComment = async (req, res, next) => {
    try {
        const { name, text, userId } = req.body;
        const post = await Post.findById(req.params.id);

        if (post) {
            const comment = {
                name,
                text,
                userId,
            };
            post.comments.push(comment);
            const updatedPost = await post.save();
            res.status(201).json(updatedPost);
        } else {
            res.status(404);
            throw new Error('Article non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Reply to a comment
// @route   POST /api/posts/:id/comments/:commentId/reply
// @access  Public
export const replyComment = async (req, res, next) => {
    try {
        const { name, text, userId } = req.body;
        const post = await Post.findById(req.params.id);

        if (post) {
            const comment = post.comments.id(req.params.commentId);
            if (comment) {
                const reply = {
                    name,
                    text,
                    userId,
                };
                comment.replies.push(reply);
                const updatedPost = await post.save();
                res.Status(201).json(updatedPost);
            } else {
                res.status(404);
                throw new Error('Commentaire non trouvé');
            }
        } else {
            res.status(404);
            throw new Error('Article non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a comment
// @route   DELETE /api/posts/:postId/comments/:commentId
// @access  Public (Owner) or Admin
export const deleteComment = async (req, res, next) => {
    try {
        const { userId: _userId, role: _role } = req.body; // In a real app, userId/role would come from auth middleware usually, but per requirements this is mixed public/protected.
        // Wait, for public delete, we need to know who is deleting.
        // The requirement says: "autorisé si userId match OU admin"
        // For admin, we have authAdmin, but for user, we don't have a token for everything.
        // We'll assume the client sends userId in the body for verification against the comment's userId,
        // OR if the request is armed with an Admin Token.

        // Check if request has admin user attached (from authAdmin middleware, if applied?)
        // This route is tricky because it can be accessed by both.
        // Let's assume we handle the logic here.

        const post = await Post.findById(req.params.postId);

        if (!post) {
            res.status(404);
            throw new Error('Article non trouvé');
        }

        const comment = post.comments.id(req.params.commentId);
        if (!comment) {
            res.status(404);
            throw new Error('Commentaire non trouvé');
        }

        // Logic: If req.user (admin) exists OR body.userId matches comment.userId
        // We need to support both authenticated admin delete and public user delete (if they are the owner)
        // But since this is a public route mostly, how do we securely know it's the admin without the middleware?
        // We will apply a custom logic or middleware on the route.

        // For now, let's look at the body.
        // If it's an admin request, maybe they send a secret or we rely on the route being protected?
        // The requirements list "DELETE /api/posts/:postId/comments/:commentId" under "Routes publiques"
        // "autorisé si userId match OU admin".
        // This implies we need to check both.

        // Simplified logic: Check body for userId match. 
        // For admin, we might need to check if the user passed an admin flag/token? 
        // Actually, usually admin routes are under /api/admin or protected.
        // But here it says "Routes publiques".

        // Let's implement checking `req.body.userId` against `comment.userId`.
        // And if `req.user && req.user.role === 'admin'` (if we attach optional auth middleware).

        let isAuthorized = false;

        if (req.user && req.user.role === 'admin') {
            isAuthorized = true;
        } else if (req.body.userId && req.body.userId === comment.userId) {
            isAuthorized = true;
        }

        if (!isAuthorized) {
            res.status(401);
            throw new Error('Non autorisé à supprimer ce commentaire');
        }

        comment.deleteOne();
        const updatedPost = await post.save();
        res.json(updatedPost);

    } catch (error) {
        next(error);
    }
};

// @desc    Delete a reply
// @route   DELETE /api/posts/:postId/comments/:commentId/replies/:replyId
// @access  Public (Owner) or Admin
export const deleteReply = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) {
            res.status(404);
            throw new Error('Article non trouvé');
        }

        const comment = post.comments.id(req.params.commentId);
        if (!comment) {
            res.status(404);
            throw new Error('Commentaire non trouvé');
        }

        const reply = comment.replies.id(req.params.replyId);
        if (!reply) {
            res.status(404);
            throw new Error('Réponse non trouvée');
        }

        let isAuthorized = false;
        if (req.user && req.user.role === 'admin') {
            isAuthorized = true;
        } else if (req.body.userId && req.body.userId === reply.userId) {
            isAuthorized = true;
        }

        if (!isAuthorized) {
            res.status(401);
            throw new Error('Non autorisé à supprimer cette réponse');
        }

        reply.deleteOne();
        const updatedPost = await post.save();
        res.json(updatedPost);

    } catch (error) {
        next(error);
    }
}

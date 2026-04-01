import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import { formatDate } from '../../utils/formatDate';
import { MessageSquare, Trash2, Reply } from 'lucide-react';

const CommentsSection = ({ postId, comments, onCommentAdded, _onDeleteComment }) => {
    const [newComment, setNewComment] = useState({ name: '', text: '' });
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState({ name: '', text: '' });
    const [loading, setLoading] = useState(false);

    // Simulated user ID for demo purposes (in a real app, this comes from auth context)
    const _currentUserId = "user_" + Math.random().toString(36).substr(2, 9);
    // Note: For a real app, we'd need a way to persist this ID or use real auth.
    // For this demo, we'll let the user type their name, and we'll generate an ID for the session/request?
    // Actually, the backend requires userId. Let's just generate one if not present in localStorage.

    const getUserId = () => {
        let uid = localStorage.getItem('blog_user_id');
        if (!uid) {
            uid = "user_" + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('blog_user_id', uid);
        }
        return uid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.name || !newComment.text) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/posts/${postId}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...newComment,
                    userId: getUserId()
                })
            });
            const updatedPost = await res.json();
            onCommentAdded(updatedPost);
            setNewComment({ name: '', text: '' });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleReply = async (e, commentId) => {
        e.preventDefault();
        if (!replyText.name || !replyText.text) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/posts/${postId}/comments/${commentId}/reply`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...replyText,
                    userId: getUserId()
                })
            });
            const updatedPost = await res.json();
            onCommentAdded(updatedPost);
            setReplyingTo(null);
            setReplyText({ name: '', text: '' });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (commentId, replyId = null) => {
        if (!window.confirm('Voulez-vous vraiment supprimer ce message ?')) return;

        try {
            let url = `/api/posts/${postId}/comments/${commentId}`;
            if (replyId) {
                url += `/replies/${replyId}`;
            }

            const res = await fetch(url, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    // Pass userId so backend can verify ownership (simple verification)
                },
                body: JSON.stringify({ userId: getUserId() })
            });

            if (res.ok) {
                const updatedPost = await res.json();
                onCommentAdded(updatedPost); // Reuse this to update state
            } else {
                alert('Impossible de supprimer ce message (non autorisé ?)');
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <section className="comments-section" style={{ marginTop: '4rem' }}>
            <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageSquare /> Commentaires ({comments.length})
            </h3>

            {/* New Comment Form */}
            <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '1.5rem', marginBottom: '3rem' }}>
                <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Votre nom"
                        value={newComment.name}
                        onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                        style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-main)',
                            color: 'var(--text-main)',
                            width: '100%'
                        }}
                        required
                    />
                    <textarea
                        placeholder="Votre commentaire..."
                        value={newComment.text}
                        onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                        style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-main)',
                            color: 'var(--text-main)',
                            width: '100%',
                            minHeight: '100px',
                            resize: 'vertical'
                        }}
                        required
                    />
                </div>
                <Button type="submit" disabled={loading}>
                    {loading ? 'Envoi...' : 'Publier le commentaire'}
                </Button>
            </form>

            {/* Comments List */}
            <div className="comments-list">
                <AnimatePresence>
                    {comments.map((comment) => (
                        <motion.div
                            key={comment._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="glass-panel"
                            style={{ padding: '1.5rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <strong style={{ fontSize: '1.1rem' }}>{comment.name}</strong>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    {formatDate(comment.date)}
                                </span>
                            </div>
                            <p style={{ marginBottom: '1rem', whiteSpace: 'pre-wrap' }}>{comment.text}</p>

                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem' }}>
                                <button
                                    onClick={() => setReplyingTo(replyingTo === comment._id ? null : comment._id)}
                                    style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                                >
                                    <Reply size={14} /> Répondre
                                </button>
                                {/* Only show delete if it looks like our comment (simple client-side check) */}
                                {comment.userId === getUserId() && (
                                    <button
                                        onClick={() => handleDelete(comment._id)}
                                        style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                                    >
                                        <Trash2 size={14} /> Supprimer
                                    </button>
                                )}
                            </div>

                            {/* Reply Form */}
                            {replyingTo === comment._id && (
                                <motion.form
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    onSubmit={(e) => handleReply(e, comment._id)}
                                    style={{ marginTop: '1rem', paddingLeft: '1rem', borderLeft: '2px solid var(--border)' }}
                                >
                                    <div style={{ display: 'grid', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <input
                                            type="text"
                                            placeholder="Votre nom"
                                            value={replyText.name}
                                            onChange={(e) => setReplyText({ ...replyText, name: e.target.value })}
                                            style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                                            required
                                        />
                                        <textarea
                                            placeholder="Votre réponse..."
                                            value={replyText.text}
                                            onChange={(e) => setReplyText({ ...replyText, text: e.target.value })}
                                            style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)', minHeight: '60px' }}
                                            required
                                        />
                                    </div>
                                    <Button size="sm" type="submit" disabled={loading}>Répondre</Button>
                                </motion.form>
                            )}

                            {/* Replies List */}
                            {comment.replies && comment.replies.length > 0 && (
                                <div style={{ marginTop: '1.5rem', paddingLeft: '2rem', borderLeft: '1px solid var(--border)' }}>
                                    {comment.replies.map(reply => (
                                        <div key={reply._id} style={{ marginBottom: '1rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                <strong>{reply.name}</strong>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{formatDate(reply.date)}</span>
                                            </div>
                                            <p>{reply.text}</p>
                                            {reply.userId === getUserId() && (
                                                <button
                                                    onClick={() => handleDelete(comment._id, reply._id)}
                                                    style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '0.8rem', marginTop: '0.25rem' }}
                                                >
                                                    Supprimer
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default CommentsSection;

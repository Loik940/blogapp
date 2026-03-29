import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PostCard from '../components/blog/PostCard';
import Tag from '../components/ui/Tag';
import categoriesData from '../data/categories.json';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [activeCategory, setActiveCategory] = useState('Tous');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch('/api/posts');
                const data = await res.json();
                setPosts(data);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };
        fetchPosts();
    }, []);

    const filteredPosts = activeCategory === 'Tous'
        ? posts
        : posts.filter(post => post.category === activeCategory);

    return (
        <div className="container">
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <h1 style={{ marginBottom: '1rem' }}>Notre Blog</h1>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Tutoriels, réflexions et analyses sur le développement frontend.
                </p>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
                {categoriesData.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '9999px',
                            border: '1px solid var(--border)',
                            background: activeCategory === category ? 'var(--primary)' : 'var(--bg-glass)',
                            color: activeCategory === category ? 'white' : 'var(--text-main)',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <motion.div
                layout
                className="grid-auto-fit"
                style={{ minHeight: '50vh' }}
            >
                <AnimatePresence>
                    {filteredPosts.map((post) => (
                        <motion.div
                            layout
                            key={post._id || post.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <PostCard post={post} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredPosts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                    Aucun article trouvé dans cette catégorie.
                </div>
            )}
        </div>
    );
};

export default Blog;

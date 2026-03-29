import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PostCard from '../components/blog/PostCard';
import Button from '../components/ui/Button';

const Home = () => {
    const [posts, setPosts] = useState([]);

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

    const recentPosts = posts.slice(0, 6);

    return (
        <>
            <section className="hero-section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '4rem 0' }}
                    >
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', fontWeight: 800 }}>
                            Explorer le <span className="text-primary">Futur</span> du Développement Web
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
                            Plongez dans React, le CSS moderne et les dernières technologies frontend.
                            Rejoignez-moi dans cette aventure pour maîtriser le web.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <Link to="/blog">
                                <Button>Commencer à lire</Button>
                            </Link>
                            <Link to="/about">
                                <Button variant="ghost">À propos de moi</Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="container" style={{ paddingBottom: '4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Articles Récents</h2>
                    <Link to="/blog" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--primary)' }}>
                        Voir tout <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid-auto-fit">
                    {recentPosts.map((post, index) => (
                        <motion.div
                            key={post._id || post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <PostCard post={post} />
                        </motion.div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Home;

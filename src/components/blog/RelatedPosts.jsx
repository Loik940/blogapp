import { motion } from 'framer-motion';
import PostCard from './PostCard';

const RelatedPosts = ({ posts }) => {
    if (!posts || posts.length === 0) return null;

    return (
        <section className="related-posts">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Vous aimerez aussi</h3>
            <div className="grid-auto-fit">
                {posts.map((post, index) => (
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
    );
};

export default RelatedPosts;

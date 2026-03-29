import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';
import Tag from '../ui/Tag';
import './PostCard.css';

const PostCard = ({ post }) => {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="post-card glass-panel"
        >
            <div className="post-image-container">
                <img src={post.image} alt={post.title} className="post-image" loading="lazy" />
                <div className="post-overlay" />
            </div>

            <div className="post-content">
                <div className="post-meta">
                    <Tag label={post.category} />
                    <span className="post-date">{formatDate(post.date)}</span>
                </div>

                <Link to={`/blog/${post._id || post.id}`}>
                    <h3 className="post-title">{post.title}</h3>
                </Link>

                <p className="post-excerpt">{post.excerpt}</p>

                <div className="post-footer">
                    <span className="post-read-time">
                        <Clock size={16} /> {post.readTime}
                    </span>
                    <Link to={`/blog/${post._id || post.id}`} className="read-more-link">
                        Lire l'article <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </motion.article>
    );
};

export default PostCard;

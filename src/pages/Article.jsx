import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Clock, ArrowLeft, Share2, Heart } from 'lucide-react';
import { formatDate } from '../utils/formatDate';
import Tag from '../components/ui/Tag';
import Button from '../components/ui/Button';
import RelatedPosts from '../components/blog/RelatedPosts';
import CommentsSection from '../components/blog/CommentsSection';
import { useState, useEffect } from 'react';

const Article = () => {
  const { id } = useParams();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUserId = () => {
    let uid = localStorage.getItem('blog_user_id');
    if (!uid) {
      uid = "user_" + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('blog_user_id', uid);
    }
    return uid;
  };
  const userId = getUserId();

  const hasLiked = post?.likedBy?.includes(userId);

  const handleLike = async () => {
    try {
      const res = await fetch(`/api/posts/${post._id}/like`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
      const updatedPost = await res.json();
      setPost(updatedPost);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/posts/${id}`);
        if (!res.ok) throw new Error('Post not found');
        const data = await res.json();
        setPost(data);

        // Fetch all posts to find related ones (simplified for now, ideally backend handles this)
        const allPostsRes = await fetch('/api/posts');
        const allPosts = await allPostsRes.json();
        const related = allPosts
          .filter(p => p.category === data.category && p._id !== data._id)
          .slice(0, 3);
        setRelatedPosts(related);
      } catch (error) {
        console.error(error);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p>Chargement...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Article non trouvé</h2>
        <Link to="/blog">
          <Button>Retour au Blog</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <motion.div
        className="progress-bar"
        style={{ scaleX }}
      />

      <article className="article-container">
        <Link to="/blog" className="back-link">
          <ArrowLeft size={16} /> Retour au Blog
        </Link>

        <header className="article-header">
          <Tag label={post.category} />
          <h1 className="article-title">{post.title}</h1>
          <div className="article-meta">
            <span>Par {post.author}</span>
            <span>•</span>
            <span>{formatDate(post.date)}</span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Clock size={16} /> {post.readTime}
            </span>
          </div>
        </header>

        <img src={post.image} alt={post.title} className="article-image" />

        <div className="article-content glass-panel">
          <p className="lead">{post.excerpt}</p>
          <hr style={{ margin: '2rem 0', borderColor: 'var(--border)' }} />

          {/* Dynamic Content */}
          {Array.isArray(post.content) ? (
            post.content.map((paragraph, index) => (
              <p key={index} style={{ marginBottom: '1.5rem', lineHeight: '1.8', fontSize: '1.125rem' }}>
                {paragraph}
              </p>
            ))
          ) : (
            <p>{post.content}</p>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <Button
            onClick={handleLike}
            variant={hasLiked ? "primary" : "outline"}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}
          >
            <Heart size={20} fill={hasLiked ? "currentColor" : "none"} />
            {post.likes || 0} J'aime
          </Button>
        </div>

        <div className="share-section">
          <h3>Partager cet article</h3>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Button variant="ghost" onClick={() => {
              const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`;
              window.open(url, '_blank', 'noopener,noreferrer');
            }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Share2 size={18} /> Twitter
            </Button>
            <Button variant="ghost" onClick={() => {
              const url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(post.title)}`;
              window.open(url, '_blank', 'noopener,noreferrer');
            }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Share2 size={18} /> LinkedIn
            </Button>
          </div>
        </div>

        <CommentsSection
          postId={post._id}
          comments={post.comments || []}
          onCommentAdded={(updatedPost) => setPost(updatedPost)}
          onDeleteComment={(updatedPost) => setPost(updatedPost)}
        />

        <RelatedPosts posts={relatedPosts} />
      </article>

      <style>{`
        .progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--primary);
          transform-origin: 0%;
          z-index: 2000;
        }
        .article-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem 1.5rem;
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
          font-weight: 500;
        }
        .back-link:hover {
          color: var(--primary);
        }
        .article-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .article-title {
          font-size: clamp(2rem, 4vw, 3rem);
          margin: 1rem 0;
        }
        .article-meta {
          display: flex;
          justify-content: center;
          gap: 1rem;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .article-image {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 1rem;
          margin-bottom: -3rem;
          position: relative;
          z-index: 1;
          box-shadow: var(--shadow-lg);
        }
        .article-content {
          padding: 4rem 2rem 2rem;
          border-radius: 1rem;
          margin-bottom: 3rem;
          position: relative;
          z-index: 2; /* glass panel sits on top/below image? actually overlapping */
          /* Let's fix overlap */
          margin-top: -3rem; /* pull up */
          background: var(--bg-card); /* Ensure opacity */
        }
        .lead {
          font-size: 1.25rem;
          font-weight: 500;
          color: var(--text-main);
        }
        .article-content hr {
            opacity: 0.2;
        }
        .article-content h3 {
          margin-top: 2rem;
        }
        .article-content p {
          margin-bottom: 1rem;
          color: var(--text-main);
          opacity: 0.9;
        }
        .share-section {
            margin-bottom: 3rem;
            text-align: center;
        }
        @media (max-width: 768px) {
            .article-image {
                height: 250px;
            }
        }
      `}</style>
    </>
  );
};

export default Article;

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const PostEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '', // handling as string, need to split for array
        category: '',
        image: '',
        readTime: '',
        author: 'Admin'
    });

    useEffect(() => {
        if (isEditing) {
            const fetchPost = async () => {
                const res = await fetch(`/api/posts/${id}`);
                const data = await res.json();
                setFormData({
                    ...data,
                    content: Array.isArray(data.content) ? data.content.join('\n\n') : data.content
                });
            };
            fetchPost();
        }
    }, [id, isEditing]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('admin_token');

        const payload = {
            ...formData,
            content: formData.content.split('\n\n').filter(p => p.trim())
        };

        const url = isEditing ? `/api/posts/${id}` : '/api/posts';
        const method = isEditing ? 'PATCH' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                navigate('/admin/dashboard');
            } else {
                alert('Erreur lors de l\'enregistrement');
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <h1 style={{ marginBottom: '2rem' }}>{isEditing ? 'Modifier l\'article' : 'Ajout d\'un Nouvel Article'}</h1>

            <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '2rem', display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <label>Titre</label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                        <label>Catégorie</label>
                        <input
                            type="text"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            required
                            style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                        />
                    </div>
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                        <label>Temps de lecture</label>
                        <input
                            type="text"
                            value={formData.readTime}
                            onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                            required
                            style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <label>Lien de l'image</label>
                    <input
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        required
                        style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                    />
                </div>

                <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <label>Extrait</label>
                    <textarea
                        value={formData.excerpt}
                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                        required
                        rows={3}
                        style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                    />
                </div>

                <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <label>Contenu (séparer les paragraphes)</label>
                    <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        required
                        rows={10}
                        style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <Button type="submit">Sauvegarder</Button>
                    <Button type="button" variant="ghost" onClick={() => navigate('/admin/dashboard')}>Annuler</Button>
                </div>
            </form>
        </div>
    );
};

export default PostEditor;

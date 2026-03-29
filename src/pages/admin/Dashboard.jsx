import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { Plus, Edit, Trash2, LogOut } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

const Dashboard = () => {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('admin_token');
        if (!token) {
            navigate('/admin/login');
            return;
        }

        const fetchPosts = async () => {
            const res = await fetch('/api/posts');
            const data = await res.json();
            setPosts(data);
        };
        fetchPosts();
    }, [navigate]);

    const handleDelete = async (id) => {
        if (!window.confirm('Supprimer cet article ?')) return;

        try {
            const token = localStorage.getItem('admin_token');
            const res = await fetch(`/api/posts/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                setPosts(posts.filter(p => p._id !== id));
            } else {
                alert('Erreur lors de la suppression');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/admin/login');
    };

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1>Tableau de bord</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link to="/admin/new">
                        <Button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Plus size={18} /> Nouvel Article
                        </Button>
                    </Link>
                    <Button variant="outline" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} color="red">
                        <LogOut size={18} /> Déconnexion
                    </Button>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>Titre</th>
                            <th style={{ padding: '1rem' }}>Catégorie</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map(post => (
                            <tr key={post._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{post.title}</td>
                                <td style={{ padding: '1rem' }}>{post.category}</td>
                                <td style={{ padding: '1rem' }}>{formatDate(post.date)}</td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                        <Link to={`/admin/edit/${post._id}`}>
                                            <Button size="sm" variant="ghost">
                                                <Edit size={16} />
                                            </Button>
                                        </Link>
                                        <Button size="sm" variant="ghost" onClick={() => handleDelete(post._id)} style={{ color: 'var(--accent)' }}>
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;

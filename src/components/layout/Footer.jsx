const Footer = () => {
    return (
        <footer className="glass-panel" style={{ marginTop: 'auto', padding: '2rem 0', borderRadius: '1rem 1rem 0 0', borderBottom: 'none' }}>
            <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <p>&copy; {new Date().getFullYear()} DevBlog. Construit par Loïk TCHEGNON.</p>
            </div>
        </footer>
    );
};

export default Footer;

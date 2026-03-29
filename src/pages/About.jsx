import { motion } from 'framer-motion';
import maPhoto from '../assets/images/profil.jpeg';

const About = () => {
    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem', borderRadius: '1rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>À propos </h1>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                        <img
                            src={maPhoto}
                            alt="Loïk TGN"
                            style={{
                                width: '150px',
                                height: '150px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '4px solid var(--bg-card)',
                                boxShadow: 'var(--shadow-lg)',
                                marginBottom: '1rem'
                            }}
                        />
                    </div>

                    <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                        Bonjour, je suis Loïk TCHEGNON. Je suis un développeur Full Stack passionné, amoureux du code propre,
                        du design moderne et du partage de connaissances.
                    </p>
                    <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                        J'ai créé ce blog pour documenter mon apprentissage et partager mes découvertes sur le monde en constante évolution
                        du développement web. Mon objectif est de créer du contenu de qualité pour aider d'autres développeurs à progresser.
                    </p>
                    <p style={{ fontSize: '1.1rem' }}>
                        Quand je ne code pas, vous pouvez me trouver en train de mater un bon film, de contribuer à l'open source,
                        ou simplement de bouffer.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default About;

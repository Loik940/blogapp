import { motion } from 'framer-motion';
import './Button.css'; // We'll creating specific CSS or use global classes

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`btn btn-${variant} ${className}`}
            onClick={onClick}
        >
            {children}
        </motion.button>
    );
};

export default Button;

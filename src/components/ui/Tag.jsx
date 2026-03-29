import './Tag.css';

const Tag = ({ label, onClick }) => {
    return (
        <span className="tag" onClick={onClick}>
            {label}
        </span>
    );
};

export default Tag;

const Card = ({ 
  children, 
  hover = false, 
  className = '',
  onClick 
}) => {
  return (
    <div 
      className={`card ${hover ? 'card-hover cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;

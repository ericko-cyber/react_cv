import React from 'react';
import styles from './Card.module.css';

const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  padding = 'default',
  ...props 
}) => {
  const cardClasses = [
    styles.card,
    hover ? styles.cardHover : '',
    styles[`padding${padding.charAt(0).toUpperCase()}${padding.slice(1)}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
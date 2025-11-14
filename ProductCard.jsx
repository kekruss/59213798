import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/actions/cartActions';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  return (
    <div className={styles.productCard}>
      <img 
        src={product.image} 
        alt={product.name}
        className={styles.image}
      />
      
      <div className={styles.content}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.category}>{product.category}</p>
        <p className={styles.description}>{product.description}</p>
        
        <div className={styles.footer}>
          <span className={styles.price}>{product.price} ₽</span>
          <button 
            className={styles.addButton}
            onClick={handleAddToCart}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
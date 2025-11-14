import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductList.module.css';

const ProductList = ({ products, filter, sort }) => {
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    if (filter.category) {
      filtered = filtered.filter(product => product.category === filter.category);
    }

    if (filter.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(filter.search.toLowerCase())
      );
    }

    if (filter.priceRange) {
      filtered = filtered.filter(product =>
        product.price >= filter.priceRange.min &&
        product.price <= filter.priceRange.max
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'price':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return sorted;
  }, [products, filter, sort]);

  if (filteredAndSortedProducts.length === 0) {
    return (
      <div className={styles.noProducts}>
        <h3>Товары не найдены</h3>
        <p>Попробуйте изменить параметры фильтрации</p>
      </div>
    );
  }

  return (
    <div className={styles.productList}>
      {filteredAndSortedProducts.map(product => (
        <Link 
          key={product.id} 
          to={`/products/${product.id}`}
          className={styles.productLink}
        >
          <ProductCard product={product} />
        </Link>
      ))}
    </div>
  );
};

export default ProductList;
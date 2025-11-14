import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setFilter, setSort } from '../../store/actions/productActions';
import ProductList from '../../components/ProductList/ProductList';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import SearchBar from '../../components/SearchBar/SearchBar';
import Loader from '../../components/UI/Loader/Loader';
import styles from './ProductsPage.module.css';

const ProductsPage = () => {
  const dispatch = useDispatch();
  const { items, loading, error, filter, sort } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleCategoryChange = (category) => {
    dispatch(setFilter({ category }));
  };

  const handleSearch = (searchTerm) => {
    dispatch(setFilter({ search: searchTerm }));
  };

  const handleSortChange = (sortType) => {
    dispatch(setSort(sortType));
  };

  if (loading) return <Loader />;
  if (error) return <div className={styles.error}>Ошибка: {error}</div>;

  return (
    <div className={styles.productsPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Все товары</h1>
        
        <div className={styles.filters}>
          <SearchBar onSearch={handleSearch} />
          <CategoryFilter 
            selectedCategory={filter.category}
            onCategoryChange={handleCategoryChange}
          />
          
          <select 
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="name">По названию</option>
            <option value="price">По цене (возр.)</option>
            <option value="price-desc">По цене (убыв.)</option>
          </select>
        </div>

        <ProductList 
          products={items}
          filter={filter}
          sort={sort}
        />
      </div>
    </div>
  );
};

export default ProductsPage;
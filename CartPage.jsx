import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { removeFromCart, updateQuantity, clearCart } from '../../store/actions/cartActions';
import CartItem from '../../components/CartItem/CartItem';
import styles from './CartPage.module.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector(state => state.cart);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const handleUpdateQuantity = (productId, quantity) => {
    dispatch(updateQuantity(productId, quantity));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const onSubmit = (data) => {
    console.log('Order data:', data);
    alert('Заказ оформлен!');
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <div className={styles.cartPage}>
        <div className={styles.container}>
          <h1 className={styles.title}>Корзина</h1>
          <div className={styles.emptyCart}>
            <h3>Корзина пуста</h3>
            <p>Добавьте товары из каталога</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Корзина</h1>
        
        <div className={styles.cartContent}>
          <div className={styles.itemsSection}>
            <div className={styles.itemsHeader}>
              <span>Товар</span>
              <span>Количество</span>
              <span>Цена</span>
              <span>Действия</span>
            </div>
            
            {items.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={handleRemoveItem}
                onUpdateQuantity={handleUpdateQuantity}
              />
            ))}
            
            <button 
              className={styles.clearButton}
              onClick={handleClearCart}
            >
              Очистить корзину
            </button>
          </div>

          <div className={styles.orderSection}>
            <h3>Оформление заказа</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className={styles.orderForm}>
              <div className={styles.formGroup}>
                <label>Имя</label>
                <input
                  {...register('name', { required: 'Обязательное поле' })}
                  className={styles.input}
                />
                {errors.name && <span className={styles.error}>{errors.name.message}</span>}
              </div>

              <div className={styles.formGroup}>
                <label>Email</label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Обязательное поле',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Некорректный email'
                    }
                  })}
                  className={styles.input}
                />
                {errors.email && <span className={styles.error}>{errors.email.message}</span>}
              </div>

              <div className={styles.formGroup}>
                <label>Адрес</label>
                <input
                  {...register('address', { required: 'Обязательное поле' })}
                  className={styles.input}
                />
                {errors.address && <span className={styles.error}>{errors.address.message}</span>}
              </div>

              <div className={styles.total}>
                <strong>Итого: {total} ₽</strong>
              </div>

              <button type="submit" className={styles.submitButton}>
                Оформить заказ
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
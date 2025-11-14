export const CART_ACTIONS = {
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART'
};

export const addToCart = (product) => ({
  type: CART_ACTIONS.ADD_TO_CART,
  payload: product
});

export const removeFromCart = (productId) => ({
  type: CART_ACTIONS.REMOVE_FROM_CART,
  payload: productId
});

export const updateQuantity = (productId, quantity) => ({
  type: CART_ACTIONS.UPDATE_QUANTITY,
  payload: { productId, quantity }
});

export const clearCart = () => ({
  type: CART_ACTIONS.CLEAR_CART
});
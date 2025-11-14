import { api } from '../services/api';

export const PRODUCT_ACTIONS = {
  FETCH_PRODUCTS_START: 'FETCH_PRODUCTS_START',
  FETCH_PRODUCTS_SUCCESS: 'FETCH_PRODUCTS_SUCCESS',
  FETCH_PRODUCTS_ERROR: 'FETCH_PRODUCTS_ERROR',
  FETCH_PRODUCT_START: 'FETCH_PRODUCT_START',
  FETCH_PRODUCT_SUCCESS: 'FETCH_PRODUCT_SUCCESS',
  FETCH_PRODUCT_ERROR: 'FETCH_PRODUCT_ERROR',
  SET_FILTER: 'SET_FILTER',
  SET_SORT: 'SET_SORT'
};

export const fetchProducts = () => async (dispatch) => {
  dispatch({ type: PRODUCT_ACTIONS.FETCH_PRODUCTS_START });
  try {
    const products = await api.get('/products');
    dispatch({
      type: PRODUCT_ACTIONS.FETCH_PRODUCTS_SUCCESS,
      payload: products
    });
  } catch (error) {
    dispatch({
      type: PRODUCT_ACTIONS.FETCH_PRODUCTS_ERROR,
      payload: error.message
    });
  }
};

export const fetchProduct = (id) => async (dispatch) => {
  dispatch({ type: PRODUCT_ACTIONS.FETCH_PRODUCT_START });
  try {
    const product = await api.get(`/products/${id}`);
    dispatch({
      type: PRODUCT_ACTIONS.FETCH_PRODUCT_SUCCESS,
      payload: product
    });
  } catch (error) {
    dispatch({
      type: PRODUCT_ACTIONS.FETCH_PRODUCT_ERROR,
      payload: error.message
    });
  }
};

export const setFilter = (filter) => ({
  type: PRODUCT_ACTIONS.SET_FILTER,
  payload: filter
});

export const setSort = (sort) => ({
  type: PRODUCT_ACTIONS.SET_SORT,
  payload: sort
});
import { PRODUCT_ACTIONS } from '../actions/productActions';

const initialState = {
  items: [],
  currentProduct: null,
  loading: false,
  error: null,
  filter: {
    category: '',
    priceRange: { min: 0, max: 10000 },
    search: ''
  },
  sort: 'name'
};

export const productReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRODUCT_ACTIONS.FETCH_PRODUCTS_START:
    case PRODUCT_ACTIONS.FETCH_PRODUCT_START:
      return {
        ...state,
        loading: true,
        error: null
      };

    case PRODUCT_ACTIONS.FETCH_PRODUCTS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
        error: null
      };

    case PRODUCT_ACTIONS.FETCH_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        currentProduct: action.payload,
        error: null
      };

    case PRODUCT_ACTIONS.FETCH_PRODUCTS_ERROR:
    case PRODUCT_ACTIONS.FETCH_PRODUCT_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case PRODUCT_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: { ...state.filter, ...action.payload }
      };

    case PRODUCT_ACTIONS.SET_SORT:
      return {
        ...state,
        sort: action.payload
      };

    default:
      return state;
  }
};
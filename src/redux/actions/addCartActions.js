// action types
export const ADD_ITEM = "ADD_ITEM";
export const INCREMENT = "INCREMENT";
export const CLEAR_CART = "CLEAR_CART";
export const DECREMENT = "DECREMENT";
export const DELETE_ITEM = "DELETE_ITEM";
// action creators
export const addItem = (item) => ({
  type: ADD_ITEM,
  payload: item,
});

export const increment = (id) => ({
  type: INCREMENT,
  payload: id,
});

export const clearCart = () => ({
  type: CLEAR_CART,
});
export const decrement = (id) => ({
    type: DECREMENT,
    payload: id,
  });
  export const deleteItem = (id) => ({
    type: DELETE_ITEM,
    payload: id,
  });
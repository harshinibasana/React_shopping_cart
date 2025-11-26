

import { ADD_ITEM, INCREMENT, CLEAR_CART, DECREMENT, DELETE_ITEM } from "../actions/addCartActions";

const initialState = {
  items: [],
};

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const newItem = action.payload;

      const existing = state.items.find((item) => item.id === newItem.id);

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === newItem.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...newItem, qty: 1 }],
      };
    }

    case INCREMENT: {
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, qty: item.qty + 1 }
            : item
        ),
      };
    }
    case DECREMENT: {
        return {
          ...state,
          items: state.items
            .map(item =>
              item.id === action.payload ? { ...item, qty: item.qty - 1 } : item
            )
            .filter(item => item.qty > 0) // remove item if qty = 0
        };
      }
      
      case DELETE_ITEM:
  return {
    ...state,
    items: state.items.filter(item => item.id !== action.payload)
  };


    case CLEAR_CART:
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
}


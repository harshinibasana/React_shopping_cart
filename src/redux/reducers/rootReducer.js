import { combineReducers } from 'redux';
import cartReducer  from './addCartReducer';
const rootReducer = combineReducers({
cart:cartReducer,
});
export default rootReducer;
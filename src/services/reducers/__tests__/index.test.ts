import { rootReducer } from '../index';
import { ingredientsReducer } from '../../slices/ingredientsSlice';
import { constructorReducer } from '../../slices/constructorSlice';
import { orderReducer } from '../../slices/orderSlice';
import { userReducer } from '../../slices/userSlice';
import { feedReducer } from '../../slices/feedSlice';
import { ordersReducer } from '../../slices/ordersSlice';

describe('rootReducer', () => {
  it('should return the initial state with all reducers combined', () => {
    const initialState = rootReducer(undefined, { type: '@@INIT' });
    
    expect(initialState).toEqual({
      ingredients: ingredientsReducer(undefined, { type: '@@INIT' }),
      burgerConstructor: constructorReducer(undefined, { type: '@@INIT' }),
      order: orderReducer(undefined, { type: '@@INIT' }),
      user: userReducer(undefined, { type: '@@INIT' }),
      feed: feedReducer(undefined, { type: '@@INIT' }),
      orders: ordersReducer(undefined, { type: '@@INIT' })
    });
  });

  it('should handle unknown action types', () => {
    const initialState = rootReducer(undefined, { type: '@@INIT' });
    const newState = rootReducer(initialState, { type: 'UNKNOWN_ACTION' });
    
    expect(newState).toEqual(initialState);
  });
});

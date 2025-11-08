import { ordersReducer, getOrders } from '../ordersSlice';
import { TOrder } from '@utils-types';

const mockOrders: TOrder[] = [
  {
    _id: '1',
    status: 'done',
    name: 'Test Order 1',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    number: 12345,
    ingredients: ['1', '2']
  },
  {
    _id: '2',
    status: 'pending',
    name: 'Test Order 2',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    number: 12346,
    ingredients: ['3', '4']
  }
];

describe('ordersSlice reducer', () => {
  const initialState = {
    orders: [],
    loading: false,
    error: null
  };

  it('should return initial state', () => {
    expect(ordersReducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should handle getOrders.pending', () => {
    const action = { type: getOrders.pending.type };
    const state = ordersReducer(initialState, action);
    
    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should handle getOrders.fulfilled', () => {
    const action = { 
      type: getOrders.fulfilled.type,
      payload: mockOrders
    };
    const state = ordersReducer(initialState, action);
    
    expect(state.loading).toBe(false);
    expect(state.orders).toEqual(mockOrders);
    expect(state.error).toBe(null);
  });

  it('should handle getOrders.rejected', () => {
    const errorMessage = 'Failed to fetch orders';
    const action = { 
      type: getOrders.rejected.type,
      error: { message: errorMessage }
    };
    const state = ordersReducer(initialState, action);
    
    expect(state.loading).toBe(false);
    expect(state.error).toBe(errorMessage);
  });
});

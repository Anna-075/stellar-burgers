import { orderReducer, createOrder, closeOrderModal, clearOrderError } from '../orderSlice';
import { TOrder } from '@utils-types';

const mockOrder: TOrder = {
  _id: '1',
  status: 'done',
  name: 'Test Order',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  number: 12345,
  ingredients: ['1', '2']
};

describe('orderSlice reducer', () => {
  const initialState = {
    order: null,
    orderRequest: false,
    orderModalData: null,
    error: null
  };

  it('should return initial state', () => {
    expect(orderReducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should handle createOrder.pending', () => {
    const action = { type: createOrder.pending.type };
    const state = orderReducer(initialState, action);
    
    expect(state.orderRequest).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should handle createOrder.fulfilled', () => {
    const action = { 
      type: createOrder.fulfilled.type,
      payload: { order: mockOrder }
    };
    const state = orderReducer(initialState, action);
    
    expect(state.orderRequest).toBe(false);
    expect(state.orderModalData).toEqual(mockOrder);
    expect(state.error).toBe(null);
  });

  it('should handle createOrder.rejected', () => {
    const errorMessage = 'Failed to create order';
    const action = { 
      type: createOrder.rejected.type,
      payload: errorMessage
    };
    const state = orderReducer(initialState, action);
    
    expect(state.orderRequest).toBe(false);
    expect(state.error).toBe(errorMessage);
  });

  it('should handle closeOrderModal', () => {
    let state = orderReducer(initialState, { 
      type: createOrder.fulfilled.type,
      payload: { order: mockOrder }
    });
    
    state = orderReducer(state, closeOrderModal());
    
    expect(state.orderModalData).toBe(null);
    expect(state.error).toBe(null);
  });

  it('should handle clearOrderError', () => {
    let state = orderReducer(initialState, { 
      type: createOrder.rejected.type,
      payload: 'Some error'
    });
    
    state = orderReducer(state, clearOrderError());
    
    expect(state.error).toBe(null);
  });
});

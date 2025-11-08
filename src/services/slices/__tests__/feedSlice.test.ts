import { feedReducer, getFeeds, getOrderByNumber } from '../feedSlice';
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

const mockFeedData = {
  orders: mockOrders,
  total: 100,
  totalToday: 10
};

describe('feedSlice reducer', () => {
  const initialState = {
    orders: [],
    total: 0,
    totalToday: 0,
    loading: false,
    error: null,
    currentOrder: null
  };

  it('should return initial state', () => {
    expect(feedReducer(undefined, { type: '' })).toEqual(initialState);
  });

  describe('getFeeds', () => {
    it('should handle pending', () => {
      const action = { type: getFeeds.pending.type };
      const state = feedReducer(initialState, action);
      
      expect(state.loading).toBe(true);
      expect(state.error).toBe(null);
    });

    it('should handle fulfilled', () => {
      const action = { 
        type: getFeeds.fulfilled.type,
        payload: mockFeedData
      };
      const state = feedReducer(initialState, action);
      
      expect(state.loading).toBe(false);
      expect(state.orders).toEqual(mockOrders);
      expect(state.total).toBe(100);
      expect(state.totalToday).toBe(10);
      expect(state.error).toBe(null);
    });

    it('should handle rejected', () => {
      const errorMessage = 'Failed to fetch feeds';
      const action = { 
        type: getFeeds.rejected.type,
        error: { message: errorMessage }
      };
      const state = feedReducer(initialState, action);
      
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('getOrderByNumber', () => {
    it('should handle fulfilled', () => {
      const action = { 
        type: getOrderByNumber.fulfilled.type,
        payload: { orders: [mockOrders[0]] }
      };
      const state = feedReducer(initialState, action);
      
      expect(state.loading).toBe(false);
      expect(state.currentOrder).toEqual(mockOrders[0]);
    });
  });
});

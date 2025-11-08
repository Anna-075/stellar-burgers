import { userReducer, loginUser, registerUser, getUser, updateUser, logoutUser, clearError } from '../userSlice';
import { TUser } from '@utils-types';

const mockUser: TUser = {
  email: 'test@example.com',
  name: 'Test User'
};

describe('userSlice reducer', () => {
  const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    updateUserError: null
  };

  it('should return initial state', () => {
    expect(userReducer(undefined, { type: '' })).toEqual(initialState);
  });

  describe('loginUser', () => {
    it('should handle pending', () => {
      const action = { type: loginUser.pending.type };
      const state = userReducer(initialState, action);
      
      expect(state.loading).toBe(true);
      expect(state.error).toBe(null);
    });

    it('should handle fulfilled', () => {
      const action = { 
        type: loginUser.fulfilled.type,
        payload: mockUser
      };
      const state = userReducer(initialState, action);
      
      expect(state.loading).toBe(false);
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
      expect(state.error).toBe(null);
    });

    it('should handle rejected', () => {
      const errorMessage = 'Login failed';
      const action = { 
        type: loginUser.rejected.type,
        error: { message: errorMessage }
      };
      const state = userReducer(initialState, action);
      
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('getUser', () => {
    it('should handle fulfilled', () => {
      const action = { 
        type: getUser.fulfilled.type,
        payload: mockUser
      };
      const state = userReducer(initialState, action);
      
      expect(state.loading).toBe(false);
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
    });

    it('should handle rejected with "Not authenticated"', () => {
      const action = { 
        type: getUser.rejected.type,
        payload: 'Not authenticated'
      };
      const state = userReducer(initialState, action);
      
      expect(state.user).toBe(null);
      expect(state.isAuthenticated).toBe(false);
    });
  });

  describe('updateUser', () => {
    it('should handle fulfilled', () => {
      const updatedUser = { ...mockUser, name: 'Updated User' };
      const action = { 
        type: updateUser.fulfilled.type,
        payload: updatedUser
      };
      const state = userReducer({ ...initialState, user: mockUser }, action);
      
      expect(state.loading).toBe(false);
      expect(state.user).toEqual(updatedUser);
      expect(state.updateUserError).toBe(null);
    });
  });

  describe('logoutUser', () => {
    it('should handle fulfilled', () => {
      const action = { type: logoutUser.fulfilled.type };
      const state = userReducer({ 
        ...initialState, 
        user: mockUser, 
        isAuthenticated: true 
      }, action);
      
      expect(state.loading).toBe(false);
      expect(state.user).toBe(null);
      expect(state.isAuthenticated).toBe(false);
    });
  });

  it('should handle clearError', () => {
    const stateWithError = {
      ...initialState,
      error: 'Some error',
      updateUserError: 'Update error'
    };
    
    const state = userReducer(stateWithError, clearError());
    
    expect(state.error).toBe(null);
    expect(state.updateUserError).toBe(null);
  });
});

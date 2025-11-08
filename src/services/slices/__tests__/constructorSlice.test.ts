import { constructorReducer, addBun, addIngredient, removeIngredient, moveIngredient, clearConstructor } from '../constructorSlice';
import { TIngredient, TConstructorIngredient } from '@utils-types';

const mockBun: TIngredient = {
  _id: '1',
  name: 'Test Bun',
  type: 'bun',
  proteins: 10,
  fat: 5,
  carbohydrates: 20,
  calories: 100,
  price: 200,
  image: 'image_url',
  image_large: 'image_large_url',
  image_mobile: 'image_mobile_url'
};

const mockIngredient: TIngredient = {
  _id: '2',
  name: 'Test Ingredient',
  type: 'main',
  proteins: 15,
  fat: 10,
  carbohydrates: 5,
  calories: 150,
  price: 100,
  image: 'image_url',
  image_large: 'image_large_url',
  image_mobile: 'image_mobile_url'
};

describe('constructorSlice reducer', () => {
  const initialState = {
    bun: null,
    ingredients: []
  };

  it('should return initial state', () => {
    expect(constructorReducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should handle addBun', () => {
    const action = addBun(mockBun);
    const state = constructorReducer(initialState, action);
    
    expect(state.bun).toEqual(mockBun);
    expect(state.ingredients).toEqual([]);
  });

  it('should handle addIngredient', () => {
    const action = addIngredient(mockIngredient);
    const state = constructorReducer(initialState, action);
    
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toMatchObject({
      ...mockIngredient,
      id: expect.any(String)
    });
  });

  it('should handle removeIngredient', () => {
    const addAction = addIngredient(mockIngredient);
    let state = constructorReducer(initialState, addAction);
    
    const ingredientId = state.ingredients[0].id;
    const removeAction = removeIngredient(ingredientId);
    state = constructorReducer(state, removeAction);
    
    expect(state.ingredients).toHaveLength(0);
  });

  it('should handle moveIngredient', () => {
    const ingredient1: TIngredient = { ...mockIngredient, _id: '1' };
    const ingredient2: TIngredient = { ...mockIngredient, _id: '2' };
    const ingredient3: TIngredient = { ...mockIngredient, _id: '3' };
    
    let state = constructorReducer(initialState, addIngredient(ingredient1));
    state = constructorReducer(state, addIngredient(ingredient2));
    state = constructorReducer(state, addIngredient(ingredient3));
    
    const moveAction = moveIngredient({ from: 0, to: 2 });
    state = constructorReducer(state, moveAction);
    
    expect(state.ingredients[0]._id).toBe('2');
    expect(state.ingredients[1]._id).toBe('3');
    expect(state.ingredients[2]._id).toBe('1');
  });

  it('should handle clearConstructor', () => {
    let state = constructorReducer(initialState, addBun(mockBun));
    state = constructorReducer(state, addIngredient(mockIngredient));
    
    state = constructorReducer(state, clearConstructor());
    
    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });
});

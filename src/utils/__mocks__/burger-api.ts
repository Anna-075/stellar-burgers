export const getIngredientsApi = jest.fn(() => 
  Promise.resolve([
    {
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
    }
  ])
);

export const getFeedsApi = jest.fn(() => 
  Promise.resolve({
    orders: [],
    total: 0,
    totalToday: 0
  })
);

export const getOrdersApi = jest.fn(() => 
  Promise.resolve([])
);

export const orderBurgerApi = jest.fn(() => 
  Promise.resolve({
    order: {
      _id: '1',
      status: 'done',
      name: 'Test Order',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
      number: 12345,
      ingredients: ['1', '2']
    }
  })
);

export const getOrderByNumberApi = jest.fn(() => 
  Promise.resolve({
    orders: [{
      _id: '1',
      status: 'done',
      name: 'Test Order',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
      number: 12345,
      ingredients: ['1', '2']
    }]
  })
);

export const loginUserApi = jest.fn(() => 
  Promise.resolve({
    user: { email: 'test@example.com', name: 'Test User' },
    accessToken: 'test-token',
    refreshToken: 'refresh-token'
  })
);

export const registerUserApi = jest.fn(() => 
  Promise.resolve({
    user: { email: 'test@example.com', name: 'Test User' },
    accessToken: 'test-token',
    refreshToken: 'refresh-token'
  })
);

export const getUserApi = jest.fn(() => 
  Promise.resolve({
    user: { email: 'test@example.com', name: 'Test User' }
  })
);

export const updateUserApi = jest.fn(() => 
  Promise.resolve({
    user: { email: 'test@example.com', name: 'Test User' }
  })
);

export const logoutApi = jest.fn(() => 
  Promise.resolve({})
);

export const forgotPasswordApi = jest.fn(() => 
  Promise.resolve({})
);

export const resetPasswordApi = jest.fn(() => 
  Promise.resolve({})
);

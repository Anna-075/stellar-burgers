declare namespace Cypress {
  interface Chainable<Subject = any> {
    /**
     * Кликает на кнопку "Добавить" для ингредиента
     * @param ingredientName Название ингредиента
     */
    clickAddIngredient(ingredientName: string): Chainable<void>;
    
    /**
     * Добавляет булку в конструктор
     * @param bunName Название булки
     */
    addBun(bunName: string): Chainable<void>;
    
    /**
     * Добавляет начинку в конструктор
     * @param fillingName Название начинки
     */
    addFilling(fillingName: string): Chainable<void>;
    
    /**
     * Открывает детали ингредиента на отдельной странице
     * @param ingredientName Название ингредиента
     */
    openIngredientDetails(ingredientName: string): Chainable<void>;
    
    /**
     * Возвращается назад к конструктору
     */
    goBackToConstructor(): Chainable<void>;
    
    /**
     * Закрывает модальное окно по крестику (возврат назад)
     */
    closeModalByButton(): Chainable<void>;
    
    /**
     * Закрывает модальное окно по оверлею (возврат назад)
     */
    closeModalByOverlay(): Chainable<void>;
    
    /**
     * Создает заказ
     */
    createOrder(): Chainable<void>;
    
    /**
     * Проверяет что конструктор пуст
     */
    checkEmptyConstructor(): Chainable<void>;
  }
}
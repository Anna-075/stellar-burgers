Cypress.Commands.add('clickAddIngredient', (ingredientName) => {
  cy.log(`Clicking add button for ingredient: ${ingredientName}`);
  
  cy.contains(ingredientName)
    .parents('li')
    .within(() => {
      cy.get('button').contains('Добавить').click();
    });
});

Cypress.Commands.add('addBun', (bunName) => {
  cy.clickAddIngredient(bunName);
  cy.contains(`${bunName} (верх)`).should('exist');
  cy.contains(`${bunName} (низ)`).should('exist');
});

Cypress.Commands.add('addFilling', (fillingName) => {
  cy.clickAddIngredient(fillingName);
  cy.contains(fillingName).should('exist');
});

Cypress.Commands.add('openIngredientDetails', (ingredientName) => {
  cy.contains(ingredientName).click();
  
  cy.url().should('include', '/ingredients/');
  
  cy.contains('Детали ингредиента').should('be.visible');
});

Cypress.Commands.add('goBackToConstructor', () => {
  cy.go('back');
  cy.url().should('eq', Cypress.config().baseUrl + '/');
});

Cypress.Commands.add('closeModalByButton', () => {
  cy.go('back');
});

Cypress.Commands.add('closeModalByOverlay', () => {
  cy.go('back');
});

Cypress.Commands.add('createOrder', () => {
  cy.contains('button', 'Оформить заказ').click();
  cy.wait('@createOrder');
  cy.contains('идентификатор заказа', { timeout: 10000 }).should('be.visible');
});

Cypress.Commands.add('checkEmptyConstructor', () => {
  cy.contains('Выберите булки').should('exist');
  cy.contains('Выберите начинку').should('exist');
});
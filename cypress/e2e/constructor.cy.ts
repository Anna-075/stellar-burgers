/// <reference types="cypress" />
describe('Burger Constructor', () => {
  beforeEach(() => {
    cy.fixture('ingredients.json').as('ingredientsData');
    
    cy.intercept('GET', 'api/ingredients', { fixture: 'ingredients.json' }).as('getIngredients');
    
    cy.intercept('GET', 'api/auth/user', { fixture: 'user.json' }).as('getUser');
    
    cy.intercept('POST', 'api/orders', { fixture: 'order.json' }).as('createOrder');
    
    cy.window().then((win) => {
      win.localStorage.setItem('accessToken', 'test-access-token');
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    
    cy.visit('/');
    
    cy.wait('@getIngredients');
    
    cy.wait(1000);
  });

  it('should add bun to constructor', () => {
    cy.addBun('Краторная булка N-200i');
  });

  it('should add ingredient to constructor', () => {
    cy.addFilling('Биокотлета из марсианской Магнолии');
  });

  it('should open and close ingredient modal by close button', () => {
    cy.openIngredientDetails('Краторная булка N-200i');
    
    cy.closeModalByButton();
    
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should open and close ingredient modal by overlay click', () => {
    cy.openIngredientDetails('Краторная булка N-200i');
    
    cy.closeModalByOverlay();
    
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

it('should create order and show modal', () => {
  cy.addBun('Краторная булка N-200i');
  cy.addFilling('Биокотлета из марсианской Магнолии');

  cy.createOrder();

  cy.contains('12345').should('exist');

  cy.get('body').then(($body) => {
    const modalCloseBtn = $body.find('[class*="modal"] button');
    if (modalCloseBtn.length > 0) {
      cy.get('[class*="modal"]').within(() => {
        cy.get('button').first().click({ force: true });
      });
    } 
    else if ($body.find('button').text().includes('×')) {
      cy.get('button').contains('×').click({ force: true });
    }
    else if ($body.find('[class*="close"]').length > 0) {
      cy.get('[class*="close"]').click({ force: true });
    }
    else {
      cy.get('body').type('{esc}');
    }
  });

  cy.checkEmptyConstructor();
});
});

import './commands';

beforeEach(() => {
  cy.clearLocalStorage();
  
  cy.clearCookies();
  
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});

Cypress.on('uncaught:exception', (err, runnable) => {
  console.error('Uncaught exception in application:', err);
  
  return false;
});

Cypress.on('fail', (error, runnable) => {
  console.error('Test failed:', error.message);
  throw error;
});

before(() => {
  console.log('Starting Cypress tests...');
});

after(() => {
  console.log('All Cypress tests completed');
});

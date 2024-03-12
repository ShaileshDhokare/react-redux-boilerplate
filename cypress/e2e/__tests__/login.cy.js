import responseData from '../../fixtures/response.json';

const viewports = ['ipad-2', 'macbook-13'];

viewports.forEach((viewport) => {
  describe('Login Page', () => {
    beforeEach(() => {
      cy.viewport(viewport);
      cy.visit('/login');
    });

    it('should display validation erros', () => {
      cy.get('#email').type('test');
      cy.get('#password').type('pass');
      cy.get('#email').click();

      cy.get('button').should('be.disabled');

      cy.get('.text-danger')
        .eq(0)
        .should('have.text', 'username must be at least 6 characters');
      cy.get('.text-danger')
        .eq(1)
        .should('have.text', 'password must be at least 6 characters');
    });

    it('Logs in successfully', () => {
      cy.intercept('POST', '**/auth/login?httpCookie=true', (req) => {
        req.reply(responseData.login);
      }).as('loginRequest');

      cy.get('#email').type('testuser');
      cy.get('#password').type('password123');

      cy.get('button').should('be.enabled');
      cy.get('button').click();

      cy.wait('@loginRequest');
      cy.url().should('include', '/dashboard');
      cy.get('#username').should('have.text', ' John Doe');
    });
  });
});

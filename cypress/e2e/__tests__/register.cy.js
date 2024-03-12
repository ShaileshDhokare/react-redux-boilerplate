import responseData from '../../fixtures/response.json';

const viewports = ['ipad-2', 'macbook-13'];

viewports.forEach((viewport) => {
  describe('Regsiter Page', () => {
    beforeEach(() => {
      cy.viewport(viewport);
      cy.visit('/register');
    });

    it('should display validation erros', () => {
      cy.get('#email').type('test');
      cy.get('#password').type('password');
      cy.get('#confirmPassword').type('passwor');
      cy.get('#firstname').click();

      cy.get('button').should('be.disabled');

      cy.get('.text-danger')
        .eq(0)
        .should('have.text', 'email must be a valid email');
      cy.get('.text-danger').eq(1).should('have.text', 'Passwords must match');
    });

    it('Logs in successfully', () => {
      cy.intercept('POST', '**/auth/register?httpCookie=true', (req) => {
        req.reply(responseData.login);
      }).as('registerRequest');

      cy.get('#firstname').type('John');
      cy.get('#lastname').type('Doe');
      cy.get('#username').type('johndoe');
      cy.get('#email').type('john@example.com');
      cy.get('#password').type('password');
      cy.get('#confirmPassword').type('password');

      cy.get('button').should('be.enabled');
      cy.get('button').click();

      cy.wait('@registerRequest');
      cy.url().should('include', '/dashboard');
      cy.get('#username').should('have.text', ' John Doe');
    });
  });
});

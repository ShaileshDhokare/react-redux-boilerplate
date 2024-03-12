const viewports = ['ipad-2', 'macbook-13'];

viewports.forEach((viewport) => {
  describe('Home Page', () => {
    beforeEach(() => {
      cy.viewport(viewport);
      cy.visit('/');
    });

    it('Displays the main heading correctly', () => {
      cy.get('.card h1').should('have.text', 'React Redux Boilerplate');
    });

    it('Redirects to the Sign In page when Sign In button is clicked', () => {
      cy.get('.card .btn-primary').click();
      cy.url().should('include', '/login');
    });

    it('Redirects to the Register page when Register button is clicked', () => {
      cy.get('.card .btn-secondary').click();
      cy.url().should('include', '/register');
    });
  });
});

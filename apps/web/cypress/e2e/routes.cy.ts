describe('Template Routes', () => {
  it('should load English home page without errors', () => {
    cy.visit('/');
    cy.contains('Build Amazing');
  });

  it('should load Spanish home page without errors', () => {
    cy.visit('/es');
    cy.contains('Construye Aplicaciones');
  });
});

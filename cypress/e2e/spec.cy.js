describe('teste de login', () => {
  it('deve realizar login com sucesso', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('[type="submit"]').click()
    cy.url().should('include', '/dashboard')
    cy.get(':n  th-child(8) > .oxd-main-menu-item')
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text')
  });
   it('deve realizar login com falha', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('[type="submit"]').click()
    cy.get(':nth-child(8) > .oxd-main-menu-item')
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text')  
    cy.get('.oxd-alert-content > .oxd-text > font')
});
})
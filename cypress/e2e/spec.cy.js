import userdata from '../fixtures/user-data.json'



const  selectorlist  = {
    usernamefield: '[name="username"]',
    passwordfield: '[name="password"]',
    submitbutton: '[type="submit"]',
    dashboardMenuItem: ':nth-child(8) > .oxd-main-menu-item',
    breadcrumbHeader: '.oxd-topbar-header-breadcrumb > .oxd-text',
    errorAlert: '.oxd-alert-content-text'
  }
describe('teste login', () => {
  it(' login com sucesso', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get(selectorlist.usernamefield).type(userdata.userSuccess.username)
    cy.get(selectorlist.passwordfield).type(userdata.userSuccess.password)
    cy.get(selectorlist.submitbutton).click()
    cy.url().should('include', '/dashboard/index')
    cy.get(selectorlist.breadcrumbHeader).should('contain', 'Dashboard')
    cy.get(selectorlist.dashboardMenuItem).click()
  })
  it('login com falha', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get(selectorlist.usernamefield).type(userdata.userfail.username)
    cy.get(selectorlist.passwordfield).type(userdata.userfail.password)
    cy.get(selectorlist.submitbutton).click()
    cy.get(selectorlist.errorAlert).should('contain', 'Invalid credentials')
  })
})

describe('Realizar login no site da sauce demo', () => {

    beforeEach('acessar a pagina de login', () => {

     cy.visit('/')

     })

   
    it('Realizar login com sucesso', () => {

       //preencher o campo username

     cy.xpath('//input[@placeholder="Username"]').type('standard_user')

     //preencher o campo password
  
     cy.xpath('//input[@placeholder="Password"]').type('secret_sauce')

     //clicar no botão login

     cy.xpath('//input[@id="login-button"]').click()

     //validar o titulo da página do produtos

     cy.xpath('//span[text() = "Products"]').should('have.text', 'Products')

     //validar a página que estamos

     cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')

     })

})
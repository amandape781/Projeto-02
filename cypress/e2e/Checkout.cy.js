describe('checkout', () => {  
    beforeEach('acessar a pagina de login', () => {

     cy.visit('/')
     cy.login()

    })

    it('Validar pagina do checkout', () => {

     cy.xpath('//div[@id="shopping_cart_container"]').click()

     cy.xpath('//button[@id="checkout"]').click()

     cy.xpath('//span[text() = "Checkout: Your Information"]').should('have.text', 'Checkout: Your Information')

     cy.xpath("//input[@id='first-name']").type('Amanda')

     cy.xpath("//input[@id='last-name']").type('Silva')

     cy.xpath("//input[@id='postal-code']").type('4520-603')

     cy.xpath("//input[@id='continue']").click()

     cy.url().should('eq', 'https://www.saucedemo.com/checkout-step-two.html')

     cy.xpath('//button[@id="finish"]').click()

     cy.xpath('//h2[@class="complete-header"]').should('have.text', 'Thank you for your order!')

     
    })

})
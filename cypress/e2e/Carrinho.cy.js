 describe('Entrar e validar a paagina do carrinho', () => { 
     beforeEach('acessar a pagina de login', () => {

     cy.visit('/')
     cy.login()

    })

    it('Validar pagina do carrinho', () => {

     //adicionar item camisa preta ao carrinho

     cy.xpath('//div[@class="inventory_item"]').eq(2).find('.btn_primary').click()

     //adicionar item camisa vermelha ao carrinho

     cy.xpath('//div[@class="inventory_item"]').eq(5).find('.btn_primary').click()

     //clicar no carrinho de compras

     cy.xpath('//div[@id="shopping_cart_container"]').click()

     //clicar em "continuar compras"

     cy.xpath('//button[@id="continue-shopping"]').click()

     //Adicionar item jaqueta ao carrinho

     cy.xpath('//div[@class="inventory_item"]').eq(3).find('.btn_primary').click()

     //Remover a camisa vermelha do carrinho

     cy.xpath('//button[@id="remove-test.allthethings()-t-shirt-(red)"]').click()

     //clicar no carrinho de compras novamente

     cy.xpath('//div[@id="shopping_cart_container"]').click()

     // validar pagina do carrinho

     cy.xpath('//span[text() = "Your Cart"]').should('have.text', 'Your Cart')

    })

})
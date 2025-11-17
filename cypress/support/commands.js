// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
Cypress.Commands.add('login', () => {
 cy.xpath('//input[@placeholder="Username"]').type('standard_user')
 cy.xpath('//input[@placeholder="Password"]').type('secret_sauce')
 cy.xpath('//input[@id="login-button"]').click()
 cy.xpath('//span[text() = "Products"]').should('have.text', 'Products')
 cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')
})
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import'cypress-xpath';
/// <reference types="cypress-xpath" />
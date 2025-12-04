/// <reference types="cypress" />

describe('Testes para a Agenda', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve adicionar um novo contato', () => {
        cy.get('input[placeholder="Nome"]').type('Samuel Silva') 
        cy.get('input[placeholder="Telefone"]').type('1199999-9999')
        cy.get('input[placeholder="E-mail"]').type('samuel@gmail.com')
        cy.get('button[type="submit"]').click()

        cy.contains('.contato', 'Samuel Silva').should('exist')
        cy.screenshot('novo-contato')
    })     

    it('Deve editar um contato existente', () => { 
        cy.contains('.contato', 'Samuel Silva').within(() => {
            cy.get('.edit').click() 
        })

        cy.get('input[placeholder="Nome"]').clear().type('Samuel Carvalho') 
        cy.get('input[placeholder="Telefone"]').clear().type('1188888-8888')
        cy.get('.alterar').click()

        cy.contains('.contato', 'Samuel Carvalho').should('exist')
        cy.screenshot('contato-editado')

    })
    
    it('Deve remover um contato existente', () => { 
        cy.contains('.contato', 'Samuel Carvalho').within(() => {
            cy.get('.delete').click()
        })

        cy.contains('.contato').should('not.exist', 'Samuel Carvalho')
        cy.screenshot('contato-removido')
    })
})
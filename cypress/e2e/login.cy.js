describe('Login de usuário', () => {
    
    it('Deve retornar login com sucesso', () => {
        
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('cyThiago@mock.com')
        cy.get('#password').type('123456')
        cy.get('#btnLogin').click()
        cy.get('#swal2-title').should('have.text','Login realizado')

    });

    it('Deve retornar erro quando informado a senha inválida', () => {
        
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('cyThiago@mock.com')
        cy.get('#password').type('1')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text','Senha inválida.')
    });

    it('Deve retornar erro quando informado email inválido', () => {
        
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('cyThiago')
        cy.get('#password').type('123456')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text','E-mail inválido.')
    });

    it('Deve retornar erro quando informado senha vazia', () => {
        
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('cyThiago@mock.com')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text','Senha inválida.')
    });

    it('Deve retornar erro quando informar email vazio', () => {
        
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#password').type('123456')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text','E-mail inválido.')
    });


});

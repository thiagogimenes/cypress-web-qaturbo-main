describe('Cadastro de usuário', () => {
    
    it('Não deve permitir cadastrar usuário sem nome', () => {
        
        cy.visit('https://automationpratice.com.br/register')
        cy.get('#btnRegister').click()
        cy.get('#errorMessageFirstName').should('have.text','O campo nome deve ser preenchido')
        
    });

    it('Não deve permitir cadastrar usuário sem email', () => {
        
        cy.visit('https://automationpratice.com.br/register')
        cy.get('#user').type('thiago')
        cy.get('#password').type('123456')
        cy.get('#btnRegister').click()
        cy.get('#errorMessageFirstName').should('have.text','O campo e-mail deve ser preenchido corretamente')
    });

    it('Não deve permitir cadastrar usuário sem senha', () => {
        
        cy.visit('https://automationpratice.com.br/register')
        cy.get('#user').type('thiago')
        cy.get('#email').type('thiago654@mock.com')
        cy.get('#btnRegister').click()
        cy.get('#errorMessageFirstName').should('have.text','O campo senha deve ter pelo menos 6 dígitos')
    });

    it('Deve cadastrar um usuário com sucesso', () => {
        
        cy.visit('https://automationpratice.com.br/register')
        cy.get('#user').type('thiago')
        cy.get('#email').type('thiago654@mock.com')
        cy.get('#password').type('987654')
        cy.get('#btnRegister').click()
        cy.get('#swal2-title').should('have.text','Cadastro realizado!')
    });
});
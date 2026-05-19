describe('Carrinho de Compras', () => {
    
        
        beforeEach(() => {
            // Arrange
            cy.visit('https://www.saucedemo.com/'); 
             cy.get('[data-test="username"]').type('standard_user');

            cy.get('[data-test="password"]').type('secret_sauce');

            cy.get('[data-test="login-button"]').click();
        })


        it('Adicionar itens no carrinho de compras com sucesso', () => {
        //Arrange
        // acessar a página de login

        cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');
    
        //Act

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        
        // Assert

        cy.get('.shopping_cart_badge').should('have.text', '1');
        cy.get('#shopping_cart_container').click();
        cy.contains('Sauce Labs Backpack').should('be.visible');
        
    })

    })
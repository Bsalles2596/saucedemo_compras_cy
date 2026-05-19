describe('Hooks', () => {

    before(() => {
    // Executa uma vez antes de todos os testes
    cy.log('Executando somente antes de todos os testes')
    })

    beforeEach(() => {
    // Executa antes de cada teste
    cy.log('Execute antes de cada um dos testes')
    })

    afterEach(() => {
    // Executa após cada teste
    cy.log('Execute após cada um dos testes')
    })

    after(() => {
    // Executa uma vez após todos os testes
    cy.log('Executando somente após todos os testes')
    })      

    it('Teste 1', () => {
    cy.log('Executando o teste 1')
    })

    it('Teste 2', () => {
    cy.log('Executando o teste 2')
    })  

})

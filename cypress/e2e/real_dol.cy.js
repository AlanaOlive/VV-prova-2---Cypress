const valoresParaTeste = [10.00, 50.50, 123.45, 250.00];
const taxaConversao = 0.1833113; // 1 BRL → USD

describe('Conversão BRL → USD no site do Banco Central com taxa fixa', () => {  
  valoresParaTeste.forEach((valor) => {
    it('deve converter R$ ${valor} para aproximadamente US$ ${(valor * taxaConversao).toFixed(2)}', () => {
      cy.visit('https://www.bcb.gov.br/conversao');
      cy.wait(1000);
      cy.contains('Aceitar cookies').click();
      
      cy.get('input[name="valorBRL"]', { timeout: 10000 })
        .should('be.visible')
        .wait(500)
        .type(valor.toFixed(2));
      cy.wait(1000);
     
      cy.get("#button-converter-de").click();
      cy.get('#moedaBRL').should('be.visible');
      cy.get('#moedaBRL .dropdown-item')
        .contains('Real (BRL)')
        .click();      
      cy.wait(1000);

      cy.get("#button-converter-para").click();
      cy.get('#moedaResultado1').should('be.visible');
      cy.get('#moedaResultado1 .dropdown-item')
        .contains('Dólar dos Estados Unidos (USD)')
        .click();  
      cy.wait(1000);
      
      cy.contains('Converter').click();
      cy.wait(2000);
      
      cy.get('.resultado .card-deck .card:nth-child(2) .card-body')
        .should('contain.text', 'Resultado da conversão:')
        .invoke('text')
        .then((text) => {
         
          const match = text.match(/Resultado da conversão:\s*([\d,]+)/);
          expect(match, 'Valor encontrado').to.not.be.null;

          const valorConvertido = parseFloat(match[1].replace(',', '.'));
          const esperado = +(valor * taxaConversao).toFixed(4);

          expect(valorConvertido).to.be.closeTo(esperado, 0.01);  // tolerância de 0.01 (1 cent)
        });
        cy.wait(1500);
    });
  });
});

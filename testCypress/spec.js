describe('my first cypress test suite', function () {
    it('can navigate to code repository hosting service', () => {
        cy.visit('http://juliemr.github.io/protractor-demo');
        cy.get('[ng-model="first"]').type(3)

        // Select an option with the text value "my value" from a select list
        cy.get('select[ng-model="operator"]').select('MULTIPLICATION')

        cy.get('[ng-model="second"]').type(10)

        cy.get('#gobutton').click()

        cy.get('h2').should('have.text','30')

        cy.get('table.table tbody tr').first().within(() => {
            cy.get('td').eq(2).should('have.text', '30');
          });
    })
})
describe('API health check', () => {
  it('returns a valid post', () => {
    cy.request('https://jsonplaceholder.typicode.com/posts/1')
      .its('status')
      .should('eq', 200);

    cy.request('https://jsonplaceholder.typicode.com/posts/1')
      .its('body')
      .should((body) => {
        expect(body).to.have.property('id', 1);
        expect(body).to.have.property('userId');
        expect(body).to.have.property('title');
      });
  });
});

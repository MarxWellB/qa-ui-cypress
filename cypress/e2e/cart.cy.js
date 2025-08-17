describe('SauceDemo - Cart', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
  });

  it('adds a product to the cart', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_badge').should('contain.text', '1');
  });

  it('removes a product from the cart', () => {
    // añade primero
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('.shopping_cart_link').click();

    // quita en el carrito
    cy.get('[data-test="remove-sauce-labs-bike-light"]').click();
    cy.get('.cart_item').should('not.exist');
  });
});

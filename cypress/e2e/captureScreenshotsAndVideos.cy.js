describe("Screenshot and Video Capture in Cypress", function () {
  it("captures screenshots manually", function () {
    cy.visit("https://example.cypress.io");
    cy.get("h1").should("be.visible");
    cy.screenshot("homepage");
    cy.get(".navbar-brand").screenshot("navigation");
  });

  // automatically capture screenshot & video on failure - only when you execute through CLI

  it("captures screenshots and videos automatically on test failure", function () {
    cy.visit("https://example.cypress.io/commands/actions");
    cy.get("h1").should("contain.text", "Actions");
  });
});

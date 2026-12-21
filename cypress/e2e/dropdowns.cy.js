describe("Dropdown Menu Interactions", function () {
  // this.timeout(60000)

  it.skip("should select an option from a dynamic dropdown", () => {
    cy.visit("https://www.google.com");
    cy.get(".gLFyf").type("cypress automation");
    cy.get("div.wM6W7d>span").should("be.visible").should("have.length.greaterThan", 0);
    cy.get("div.wM6W7d>span").each(($el) => {
      if ($el.text() === "cypress automation") {
        cy.wrap($el).click();
      }
    });
  });

  it("should select a country from a standard dropdown", () => {
    cy.visit("https://example.cypress.io/commands/actions");
    cy.get(".action-select")
      .select("fr-bananas")
      .should("have.value", "fr-bananas");
  });

  it("should select a country from a custom dropdown", () => {
    cy.visit("https://example.cypress.io");
    cy.document().then((document) => {
      document.body.innerHTML = `
        <button id="country-toggle">Choose country</button>
        <ul id="country-options" hidden>
          <li role="option">Nigeria</li>
          <li role="option">Italy</li>
        </ul>
      `;
    });
    cy.get("#country-toggle").click();
    cy.get("#country-options").invoke("removeAttr", "hidden");
    cy.contains("#country-options [role='option']", "Italy").click();
    cy.get("#country-toggle").invoke("text", "Italy");
    cy.get("#country-toggle").should("have.text", "Italy");
  });

  it("should select a suggestion from an auto-suggest dropdown", function () {
    cy.visit("https://www.wikipedia.org/");
    cy.get("#searchInput").type("university of nige");
    cy.get(".suggestion-title").contains("University of Nigeria").click();
  });
});
describe("parsing JSON response", () => {
  it("parsing simple JSON response", () => {
    cy.request("GET", "https://jsonplaceholder.typicode.com/users").then((response) => {
      expect(response.status).equal(200);
      expect(response.body).has.length(10);
      expect(response.body[0]).has.property("id", 1);
      expect(response.body[0]).has.property("name", "Leanne Graham");
      expect(response.body[0]).has.property("username", "Bret");
      expect(response.body[0]).has.property("email", "Sincere@april.biz");
      expect(response.body[0].address).has.property("city", "Gwenborough");
    });
  });

  it("parsing complex JSON response", () => {
    cy.request({
      method: "GET",
      url: "https://jsonplaceholder.typicode.com/users",
      qs: { _limit: 5 },
    }).then((response) => {
      expect(response.status).equal(200);
      expect(response.body).has.length(5);
      expect(response.body[4].id).equal(5);
      expect(response.body.map((user) => user.id)).deep.equal([1, 2, 3, 4, 5]);
    });
  });
});
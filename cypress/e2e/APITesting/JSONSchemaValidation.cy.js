const Ajv = require("ajv");
const ajv = new Ajv();

describe("Schema validation", () => {
  const schema = {
    $schema: "http://json-schema.org/draft-07/schema#",
    type: "array",
    items: {
      type: "object",
      properties: {
        id: { type: "number" },
        name: { type: "string" },
        username: { type: "string" },
        email: { type: "string" },
        address: { type: "object" },
        phone: { type: "string" },
        website: { type: "string" },
        company: { type: "object" },
      },
      required: ["id", "name", "username", "email", "address", "phone", "website", "company"],
    },
  };

  it("schema should validate against response", () => {
    cy.request({
      method: "GET",
      url: "https://jsonplaceholder.typicode.com/users",
    }).then((response) => {
      const validate = ajv.compile(schema);
      const isValid = validate(response.body);
      expect(isValid).to.be.true;
    });
  });
});

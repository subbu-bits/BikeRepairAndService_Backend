const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Bike Repair and Service API",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:5050",
      },
    ],

    // ✅ MUST BE INSIDE definition
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },

    // ✅ ALSO INSIDE definition
    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  // where swagger reads your route comments
  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJsdoc(options);
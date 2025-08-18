import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Orders Service API",
      version: "1.0.0",
      description: "API para manejar órdenes y eventos con Kafka",
    },
    servers: [
      { url: "http://localhost:4002/api/v1" },
    ],
  },
  apis: ["./routes/*.js", "./controllers/*.js"], // Archivos donde se documentan endpoints
};

const specs = swaggerJsdoc(options);

export function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
}

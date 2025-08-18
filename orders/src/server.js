import fs from "fs";
import express from "express";
import ordersRoutes from "./routes/orders.routes.js";
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
const file = fs.readFileSync("./swagger.yaml", "utf8");
const swaggerDocument = YAML.parse(file);

export function createServer() {
  const app = express();

  app.use(express.json());

  app.use("/api/v1/orders", ordersRoutes);

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  return app;
}

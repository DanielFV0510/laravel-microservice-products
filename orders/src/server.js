import express from "express";
import ordersRoutes from "./routes/orders.routes.js";

export function createServer() {
  const app = express();

  app.use(express.json());

  app.use("/api/v1/orders", ordersRoutes);

  return app;
}

import dotenv from "dotenv";
import "dotenv/config";
import { ServerBootstrap } from "./core/bootstrap/server.bootstrap.js";
import { KafkaService } from "./core/services/kafka.service.js";

// TODO: MEJORAR LO DE LAS RUTAS:
import ordersRoutes from "./routes/orders.routes.js";
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import fs from "fs";
const file = fs.readFileSync("./swagger.yaml", "utf8");
const swaggerDocument = YAML.parse(file);

dotenv.config();

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    const serverBootstrap = ServerBootstrap.getInstance();
    const app = serverBootstrap.initializeApp();
    
    app.use("/api/v1/orders", ordersRoutes);
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
    
    const kafkaService = KafkaService.getInstance(
      ["orders", "inventory", "products"],
      "inventory-service-group"
    );

    // Init Kafka (create topics and connect producer)
    await kafkaService.initialize();

    // Start server
    await serverBootstrap.start(PORT, async () => {
      // Connect consumer after server is ready
      await kafkaService.connectConsumer();

      console.log(`🚀 Inventory service running on port ${PORT}`);
    });

    // Handle signals for graceful shutdown
    process.on("SIGINT", async () => {
      console.log("\n📴 Shutting down service...");
      await kafkaService.shutdown();
      await serverBootstrap.stop();
      process.exit(0);
    });

    process.on("SIGTERM", async () => {
      console.log("\n📴 Shutting down service...");
      await kafkaService.shutdown();
      await serverBootstrap.stop();
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ Error iniciando servicio Inventory", error);
    process.exit(1);
  }
}

start().catch((error) => {
  console.error("❌ Error iniciando servicio Orders", error);
});

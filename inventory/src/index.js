import dotenv from "dotenv";
import "dotenv/config";
import { ServerBootstrap } from "./core/bootstrap/server.bootstrap.js";
import { KafkaService } from "./core/services/kafka.service.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    // Inicializar Server Bootstrap
    const serverBootstrap = ServerBootstrap.getInstance();
    const app = serverBootstrap.initializeApp();
    
    // Inicializar Kafka Service
    const kafkaService = KafkaService.getInstance(
      ["orders", "inventory", "products"], 
      "inventory-service-group"
    );
    
    // Inicializar Kafka (crea topics y conecta producer)
    await kafkaService.initialize();

    // Iniciar servidor
    await serverBootstrap.start(PORT, async () => {
      // Conectar consumer después de que el servidor esté listo
      await kafkaService.connectConsumer();
      
      console.log(`🚀 Inventory service running on port ${PORT}`);
    });

    // Manejo de señales para un cierre limpio
    process.on('SIGINT', async () => {
      console.log('\n📴 Cerrando servicio...');
      await kafkaService.shutdown();
      await serverBootstrap.stop();
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      console.log('\n📴 Cerrando servicio...');
      await kafkaService.shutdown();
      await serverBootstrap.stop();
      process.exit(0);
    });

  } catch (err) {
    console.error("❌ Error iniciando servicio Inventory", err);
    process.exit(1);
  }
}

start().catch((err) => {
  console.error("❌ Error iniciando servicio Inventory", err);
});

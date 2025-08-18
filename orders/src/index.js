import dotenv from "dotenv";
import "dotenv/config";
import { createServer } from "./server.js";
import { connectProducer } from "./kafka/producer.js";
import { connectConsumer } from "./kafka/consumer.js";
import { Kafka } from "kafkajs";

dotenv.config();

const PORT = process.env.PORT || 4000;
const KAFKA_BROKER = process.env.KAFKA_BROKER || "kafka:9092";
const TOPIC = "orders";

async function ensureTopic() {
  const kafka = new Kafka({
    clientId: "orders-admin",
    brokers: [KAFKA_BROKER],
  });

  const admin = kafka.admin();
  await admin.connect();

  const topics = await admin.listTopics();

  if (!topics.includes(TOPIC)) {
    await admin.createTopics({
      topics: [
        {
          topic: TOPIC,
          numPartitions: 1,
          replicationFactor: 1,
        },
      ],
    });
    console.log(`✅ Topic "${TOPIC}" creado`);
  } else {
    console.log(`ℹ️ Topic "${TOPIC}" ya existe`);
  }

  await admin.disconnect();
}

async function start() {
  const app = createServer();

  await ensureTopic();

  await connectProducer();
  await connectConsumer();

  app.listen(PORT, () => {
    console.log(`🚀 Orders service running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("❌ Error iniciando servicio Orders", err);
});

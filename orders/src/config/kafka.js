import { Kafka } from "kafkajs";

// Mock de Kafka para entorno de test
const kafka = process.env.NODE_ENV === 'test' ? {
  producer: () => ({
    connect: () => Promise.resolve(),
    disconnect: () => Promise.resolve(),
    send: () => Promise.resolve(),
  })
} : new Kafka({
  clientId: process.env.SERVICE_NAME,
  brokers: [process.env.KAFKA_BROKERS],
});

export default kafka;

import { Kafka } from "kafkajs";

export class KafkaBootstrap {
  static instance = null;

  constructor() {
    this.kafka = new Kafka({
      clientId: process.env.SERVICE_NAME || "inventory-service",
      brokers: [process.env.KAFKA_BROKERS || "kafka:9092"],
    });
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new KafkaBootstrap();
    }
    return this.instance.kafka;
  }

  static async createTopics(topics = []) {
    const kafka = this.getInstance();
    const admin = kafka.admin();
    
    try {
      await admin.connect();
      const existingTopics = await admin.listTopics();
      
      const newTopics = topics.filter(topic => !existingTopics.includes(topic));
      
      if (newTopics.length === 0) {
        console.log("ℹ️ Todos los topics ya existen");
        return;
      }

      await admin.createTopics({
        topics: newTopics.map(topic => ({
          topic,
          numPartitions: 1,
          replicationFactor: 1,
        })),
      });
      
      console.log(`✅ Topics creados: ${newTopics.join(", ")}`);
    } catch (error) {
      console.error("❌ Error creando topics:", error);
      throw error;
    } finally {
      await admin.disconnect();
    }
  }
}

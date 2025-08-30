import { KafkaBootstrap } from "../bootstrap/kafka.bootstrap.js";
import { EventRouter } from "../../events/EventRouter.js";

export class KafkaService {
  static instance = null;

  constructor(topics = [], groupId = "inventory-service-group") {
    this.kafka = KafkaBootstrap.getInstance();
    this.topics = topics;
    this.groupId = groupId;
    this.producer = null;
    this.consumer = null;
  }

  static getInstance(topics = ["orders", "inventory", "products"], groupId = "inventory-service-group") {
    if (!this.instance) {
      this.instance = new KafkaService(topics, groupId);
    }
    return this.instance;
  }

  async initialize() {
    try {
      await KafkaBootstrap.createTopics(this.topics);
      
      await this.connectProducer();
      
      console.log("✅ KafkaService inicializado correctamente");
    } catch (error) {
      console.error("❌ Error inicializando KafkaService:", error);
      throw error;
    }
  }

  async connectProducer() {
    if (this.producer) return this.producer;
    
    try {
      this.producer = this.kafka.producer();
      await this.producer.connect();
      console.log("✅ Kafka Producer conectado");
      return this.producer;
    } catch (error) {
      console.error("❌ Error conectando producer:", error);
      throw error;
    }
  }

  async disconnectProducer() {
    if (!this.producer) return;
    
    try {
      await this.producer.disconnect();
      this.producer = null;
      console.log("✅ Kafka Producer desconectado");
    } catch (error) {
      console.error("❌ Error desconectando producer:", error);
    }
  }

  async connectConsumer() {
    if (this.consumer) return this.consumer;
    
    try {
      this.consumer = this.kafka.consumer({ groupId: this.groupId });
      await this.consumer.connect();
      
      // Suscribirse a todos los topics
      for (const topic of this.topics) {
        await this.consumer.subscribe({ topic, fromBeginning: true });
      }
      
      console.log(`✅ Kafka Consumer conectado y suscrito a topics: ${this.topics.join(", ")}`);
      
      // Iniciar el procesamiento de mensajes
      await this.consumer.run({
        eachMessage: this.handleMessage.bind(this),
      });
      
      return this.consumer;
    } catch (error) {
      console.error("❌ Error conectando consumer:", error);
      throw error;
    }
  }

  async disconnectConsumer() {
    if (!this.consumer) return;
    
    try {
      await this.consumer.disconnect();
      this.consumer = null;
      console.log("✅ Kafka Consumer desconectado");
    } catch (error) {
      console.error("❌ Error desconectando consumer:", error);
    }
  }

  async sendMessage(topic, message) {
    if (!this.producer) {
      throw new Error("Producer no conectado. Llama a connectProducer() primero.");
    }
    
    try {
      await this.producer.send({
        topic,
        messages: [{ value: JSON.stringify(message) }],
      });
      console.log(`📤 Mensaje enviado a [${topic}]`, message);
    } catch (error) {
      console.error(`❌ Error enviando mensaje a [${topic}]:`, error);
      throw error;
    }
  }

  async handleMessage({ topic, partition, message }) {
    try {
      // 🔧 INFRAESTRUCTURA: Solo parsear el mensaje
      const event = JSON.parse(message.value.toString());
      
      // 🏢 NEGOCIO: Delegar el procesamiento al EventRouter
      await EventRouter.routeEvent(event, { topic, partition });
      
    } catch (error) {
      console.error("⚠️ Error en infraestructura Kafka:", error);
      throw error;
    }
  }

  async shutdown() {
    await this.disconnectProducer();
    await this.disconnectConsumer();
    console.log("✅ KafkaService apagado correctamente");
  }
}

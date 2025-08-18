import kafka from "../config/kafka.js";

const consumer = kafka.consumer({ groupId: process.env.KAFKA_GROUP });

export async function connectConsumer() {
  await consumer.connect();
  console.log("✅ Kafka Consumer conectado");

  await consumer.subscribe({ topic: "products", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const event = JSON.parse(message.value.toString());
      console.log(`📥 Evento recibido de [${topic}]`, event);

    },
  });
}

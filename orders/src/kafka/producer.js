import kafka from "../config/kafka.js";

// Entorno de test
const producer = process.env.NODE_ENV === 'test' ? null : kafka.producer();

export async function connectProducer() {
  if (process.env.NODE_ENV === 'test') {
    console.log("✅ Kafka Producer (TEST MODE) - Mock conectado");
    return;
  }
  await producer.connect();
  console.log("✅ Kafka Producer conectado");
}

export async function sendMessage(topic, message) {
  if (process.env.NODE_ENV === 'test') {
    console.log(`📤 Mensaje enviado (TEST MODE) a [${topic}]`, message);
    return;
  }
  await producer.send({
    topic,
    messages: [{ value: JSON.stringify(message) }],
  });
  console.log(`📤 Mensaje enviado a [${topic}]`, message);
}

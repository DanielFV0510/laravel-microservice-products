import { handleOrderCreated } from "./handlers/orderCreatedHandler.js";
import { INCOMING_EVENTS } from "./types/eventTypes.js";

/**
 * Router de eventos - Maneja el ruteo de eventos a sus handlers correspondientes
 * Esta es la capa de lógica de negocio que decide qué hacer con cada evento
 */
export class EventRouter {
  
  /**
   * Procesa eventos y delega al handler correspondiente
   * @param {Object} event - El evento parseado de Kafka
   * @param {Object} metadata - Metadatos del mensaje (topic, partition, etc.)
   */
  static async routeEvent(event, metadata = {}) {
    try {
      const { topic } = metadata;
      
      console.log(`📥 Evento recibido de [${topic}]`, event);

      switch (event.event) {
        case INCOMING_EVENTS.ORDER_CREATED:
          console.log(`🛒 Pedido recibido: ${event.data.order_id}`);
          await handleOrderCreated(event);
          break;
        default:
          console.log(`ℹ️ Evento ignorado: ${event.event}`);
      }
    } catch (error) {
      console.error("⚠️ Error procesando evento:", error);
      throw error;
    }
  }
}

import { KafkaService } from "../../core/services/kafka.service.js";
import { OUTGOING_EVENTS } from "../types/eventTypes.js";

export class OrderEventDispatcher {
  static async emitOrderCreated(order) {
    const event = {
      event: OUTGOING_EVENTS.ORDER_CREATED,
      data: {
        order_id: order.id,
        product_id: order.productId,
        quantity: order.quantity,
        status: order.status,
      },
      meta: {
        version: 1,
        source: "orders-service",
        created_at: new Date().toISOString(),
      },
    };
    const kafkaService = KafkaService.getInstance();

    await kafkaService.sendMessage("orders", event);
    return event;
  }
  static async emitOrderDeleted(order) {
    const event = {
      event: OUTGOING_EVENTS.ORDER_DELETED,
      data: {
        order_id: order.id,
        product_id: order.productId,
        quantity: order.quantity,
        status: order.status,
      },
      meta: {
        version: 1,
        source: "orders-service",
        created_at: new Date().toISOString(),
      },
    };
    const kafkaService = KafkaService.getInstance();

    await kafkaService.sendMessage("orders", event);
  }
}

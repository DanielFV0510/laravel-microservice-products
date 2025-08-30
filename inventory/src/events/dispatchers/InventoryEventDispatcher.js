import { KafkaService } from "../../core/services/kafka.service.js";
import { OUTGOING_EVENTS } from "../types/eventTypes.js";

export class InventoryEventDispatcher {
  static async emitStockReserved(order_id, items) {
    const data = {
      type: OUTGOING_EVENTS.STOCK_RESERVED,
      payload: {
        order_id,
        reservedItems: items,
      },
    };

    const kafkaService = KafkaService.getInstance();
    await kafkaService.sendMessage("inventory", data);
  }

  static async emitStockRejected(order_id, items) {
    const kafkaService = KafkaService.getInstance();
    const data = {
      type: OUTGOING_EVENTS.STOCK_REJECTED,
      payload: {
        order_id,
        reservedItems: items,
      },
    };
    await kafkaService.sendMessage("inventory", data);
  }
}

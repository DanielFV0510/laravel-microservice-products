/**
 * Constantes para tipos de eventos
 * Centraliza todos los nombres de eventos para evitar errores tipográficos
 */

// 📥 Event Consumers (de otros servicios)
export const INCOMING_EVENTS = {
  ORDER_CREATED: "order_created",
  ORDER_CANCELLED: "order_cancelled",
  PAYMENT_CONFIRMED: "payment_confirmed",
  PAYMENT_FAILED: "payment_failed"
};

// 📤 Events Producers (a otros servicios)
export const OUTGOING_EVENTS = {
  STOCK_RESERVED: "stock_reserved",
  STOCK_REJECTED: "stock_rejected", 
  STOCK_UPDATED: "stock_updated",
  INVENTORY_LOW: "inventory_low"
};

// 📋 Todos los eventos (para referencia)
export const ALL_EVENTS = {
  ...INCOMING_EVENTS,
  ...OUTGOING_EVENTS
};

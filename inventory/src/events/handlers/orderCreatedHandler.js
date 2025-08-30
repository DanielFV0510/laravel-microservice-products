import { getProductStock, handleStockRejection, processStockReservation } from "../../services/inventoryService.js";

/**
 * Maneja el evento cuando se crea una nueva orden
 * @param {Object} event - El evento completo recibido de Kafka
 * @param {string} event.event - Tipo de evento 
 * @param {Object} event.data - Datos del evento
 * @param {string} event.data.order_id - ID de la orden
 * @param {string} event.data.product_id - ID del producto
 * @param {number} event.data.quantity - Cantidad solicitada
 */
export async function handleOrderCreated(event) {
  const { order_id, product_id, quantity } = event.data;

  console.log(`📦 Procesando order_created: ${order_id}`);

  try {
    const product = await getProductStock(product_id);

    if (!product || product.stock < quantity) {
      await handleStockRejection(order_id, product_id, quantity);
      return;
    }

    await processStockReservation(order_id, product_id, quantity);
    console.log(`✅ Stock reservado para orden ${order_id}`);

  } catch (error) {
    console.error(`❌ Error procesando orden ${order_id}:`, error);
    await handleStockRejection(order_id, product_id, quantity);
  }
}


import { InventoryEventDispatcher } from "../events/dispatchers/InventoryEventDispatcher.js";
import apiProductClient from "../utils/apiProductsClient.js";

export async function getProductStock(productId) {
  const { data: product } = await apiProductClient.get(
    `/products/${productId}`
  );
  return product;
}

export async function processStockReservation(order_id, product_id, quantity) {
  await apiProductClient.put(`/products/${product_id}/stock`, {
    stock: -quantity,
  });
  const items = [
    {
      product_id,
      quantity,
    },
  ];
  await InventoryEventDispatcher.emitStockReserved(order_id, items);
}

export async function handleStockRejection(order_id, product_id, quantity) {
  const items = [
    {
      product_id,
      quantity,
    },
  ];
  await InventoryEventDispatcher.emitStockRejected(order_id, items);
  console.log(`❌ Stock rechazado para orden ${order_id}`);
}

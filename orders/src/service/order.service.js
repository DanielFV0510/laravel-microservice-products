import db from "../db/models/index.js";
const { Order } = db;

export async function createOrderDb(data) {
  const { productId, product, quantity, status } = data;
  return await Order.create({
    productId,
    product,
    quantity,
    status: status || "PENDING",
  });
}

export async function getOrdersDb() {
  return await Order.findAll();
}

export async function getOrderByIdDb(id) {
  return await Order.findByPk(id);
}

export async function deleteOrderDb(id) {
  const order = await Order.findByPk(id);
  if (order) {
    await order.destroy();
  }
  return order;
}

export async function updateOrderStatusDb(id, status) {
  const order = await Order.findByPk(id);
  if (!order) {
    throw new Error("Order not found");
  }
  order.status = status;
  await order.save();
  return order;
}

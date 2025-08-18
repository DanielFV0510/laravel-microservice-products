import { sendMessage } from "../kafka/producer.js";
import db from "../db/models/index.js";

const { Order } = db;

export async function createOrder(req, res) {
  try {
    const { productId, product, quantity } = req.body;

    if (!productId || !product || !quantity) {
      return res.status(400).json({
        status: "error",
        message: "Datos incompletos",
      });
    }

    const order = await Order.create({ productId, product, quantity });

    await sendMessage("orders", {
      event: "order_created",
      data: order,
    });

    return res.status(201).json({
      status: "ok",
      order,
    });
  } catch (error) {
    console.error("❌ Error creando orden", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getOrders(req, res) {
  try {
    const orders = await Order.findAll();
    return res.json({
      status: "ok",
      orders,
    });
  } catch (error) {
    console.error("❌ Error obteniendo órdenes", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getOrderById(req, res) {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Orden no encontrada",
      });
    }

    return res.json({
      status: "ok",
      order,
    });
  } catch (error) {
    console.error("❌ Error obteniendo orden por ID", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteOrder(req, res) {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Orden no encontrada",
      });
    }

    await order.destroy();

    await sendMessage("orders", {
      event: "order_deleted",
      data: order,
    });

    return res.json({
      status: "ok",
      deleted: order,
    });
  } catch (error) {
    console.error("❌ Error eliminando orden", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

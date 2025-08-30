import { OrderEventDispatcher } from "../events/dispatchers/orderEventDispatcher.js";
import { createOrderDb, deleteOrderDb, getOrderByIdDb, getOrdersDb, updateOrderStatusDb } from "../service/order.service.js";

export async function createOrder(req, res) {
  try {
    const { productId, product, quantity, status } = req.body;

    if (!productId || !product || !quantity) {
      return res.status(400).json({
        status: "error",
        message: "Datos incompletos",
      });
    }

    const order = await createOrderDb({ productId, product, quantity, status });
    const event = await OrderEventDispatcher.emitOrderCreated(order);

    return res.status(201).json({
      status: "ok",
      order,
      published: event,
    });
  } catch (error) {
    console.error("❌ Error creando orden", error);
    return res.status(500).json({ error: "Internal server error" });
  }

}

export async function getOrders(req, res) {
  try {
    const orders = await getOrdersDb();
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
    const order = await getOrderByIdDb(id);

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
    const order = await deleteOrderDb(id);

    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Orden no encontrada",
      });
    }

    await order.destroy();

    await OrderEventDispatcher.emitOrderDeleted(order);

    return res.json({
      status: "ok",
      deleted: order,
    });
  } catch (error) {
    console.error("❌ Error eliminando orden", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
export async function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        status: "error",
        message: "Estado es requerido",
      });
    }

    const order = await updateOrderStatusDb(id, status);

    return res.json({
      status: "ok",
      order,
    });
  } catch (error) {
    console.error("❌ Error actualizando estado de la orden", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

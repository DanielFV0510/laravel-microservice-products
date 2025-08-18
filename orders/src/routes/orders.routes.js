import { Router } from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  deleteOrder,
} from "../controllers/orders.controller.js";

import { createOrderSchema } from "../validators/order.validator.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

router.post("/", validate(createOrderSchema), createOrder); // Crear orden
router.get("/", getOrders);        // Listar todas
router.get("/:id", getOrderById);  // Ver una por ID
router.delete("/:id", deleteOrder);// Eliminar

export default router;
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

router.post("/", validate(createOrderSchema), createOrder);
router.get("/", getOrders);
router.get("/:id", getOrderById);
router.delete("/:id", deleteOrder);

export default router;
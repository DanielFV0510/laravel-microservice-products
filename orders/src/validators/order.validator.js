import Joi from "joi";

export const createOrderSchema = Joi.object({
  productId: Joi.number().integer().positive().required(),
  product: Joi.string().min(1).required(),
  quantity: Joi.number().integer().positive().required(),
  status: Joi.string().valid("PENDING", "COMPLETED", "CANCELLED").default("PENDING"),
});

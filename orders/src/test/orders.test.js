import { describe, test, expect, beforeAll, beforeEach, afterEach, afterAll, jest } from '@jest/globals';
import request from "supertest";
import { ServerBootstrap } from "../core/bootstrap/server.bootstrap.js";

process.env.NODE_ENV = 'test';

jest.unstable_mockModule("../core/services/kafka.service.js", () => ({
  KafkaService: {
    getInstance: () => ({
      sendMessage: jest.fn().mockResolvedValue(true)
    })
  }
}));

let app;
let db;

beforeAll(async () => {
  // Inicializar ServerBootstrap para tests
  const serverBootstrap = ServerBootstrap.getInstance();
  app = serverBootstrap.initializeApp();
  
  // Registrar las rutas (igual que en index.js)
  const ordersRoutes = (await import("../routes/orders.routes.js")).default;
  app.use("/api/v1/orders", ordersRoutes);

  const dbModule = await import("../db/models/index.js");
  db = dbModule.default;

  // SQLite en memoria
  await db.sequelize.sync({ force: true });
});

afterAll(async () => {
  if (db && db.sequelize) {
    await db.sequelize.close();
  }
  
  const serverBootstrap = ServerBootstrap.getInstance();
  await serverBootstrap.stop().catch(() => {}); // Ignore error if not started
  ServerBootstrap.instance = null;
});

describe("Orders API - Integration Tests", () => {
  let orderId;

  test("POST /api/v1/orders -> create order", async () => {
    const res = await request(app)
      .post("/api/v1/orders")
      .send({ productId: 1, product: "Monitor", quantity: 2 });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("order");
    expect(res.body.order.product).toBe("Monitor");
    expect(res.body.order.productId).toBe(1);
    expect(res.body.order.quantity).toBe(2);

    orderId = res.body.order.id;
  });

  test("GET /api/v1/orders -> get all orders", async () => {
    const res = await request(app).get("/api/v1/orders");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("orders");
    expect(res.body.orders.length).toBeGreaterThanOrEqual(1);
  });

  test("GET /api/v1/orders/:id -> get order by id", async () => {
    const createRes = await request(app)
      .post("/api/v1/orders")
      .send({ productId: 2, product: "Laptop", quantity: 1 });
    
    const testOrderId = createRes.body.order.id;
    
    const res = await request(app).get(`/api/v1/orders/${testOrderId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.order).toHaveProperty("product", "Laptop");
  });

  test("GET /api/v1/orders/:id -> order not found", async () => {
    const res = await request(app).get(`/api/v1/orders/9999`);
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "Orden no encontrada");
  });

  test("DELETE /api/v1/orders/:id -> delete order", async () => {
    const createRes = await request(app)
      .post("/api/v1/orders")
      .send({ productId: 3, product: "Mouse", quantity: 1 });
    
    const testOrderId = createRes.body.order.id;
    
    const res = await request(app).delete(`/api/v1/orders/${testOrderId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.deleted).toHaveProperty("id", testOrderId);
    expect(res.body.deleted.product).toBe("Mouse");
  });

  test("DELETE /api/v1/orders/:id -> order not found", async () => {
    const res = await request(app).delete(`/api/v1/orders/9999`);
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "Orden no encontrada");
  });
});

describe("Orders Controller - Unit Tests", () => {
  let createOrder;
  let res;

  beforeAll(async () => {
    const controller = await import("../controllers/orders.controller.js");
    createOrder = controller.createOrder;
  });

  beforeEach(() => {
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  test("createOrder success", async () => {
    const req = { body: { productId: 1, product: "Monitor", quantity: 1 } };
    await createOrder(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ status: "ok" })
    );
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ 
        order: expect.objectContaining({
          product: "Monitor",
          quantity: 1,
          productId: 1
        })
      })
    );
  });

  test("createOrder validation fails", async () => {
    const req = { body: { productId: 1, product: "", quantity: 0 } };
    await createOrder(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ status: "error" })
    );
  });
});

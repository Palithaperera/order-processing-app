import express from "express";
import cors from "cors";
import { ordersRouter } from "./routes/orders.routes";
import { addClient } from "./infra/sse";
import swaggerUi from "swagger-ui-express";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/orders", ordersRouter);

app.get("/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();
  res.write("\n");
  addClient(res);
});

// Minimal Swagger UI pointing to OpenAPI served as static JSON
const openapiJson = {
  openapi: "3.0.3",
  info: { title: "Order API", version: "1.0.0" },
  servers: [{ url: "http://localhost:4000" }],
  paths: {
    "/orders": {
      get: { summary: "List all orders" },
      post: { summary: "Create a new order" },
    },
  },
};
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiJson));

export { app };

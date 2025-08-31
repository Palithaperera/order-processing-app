import { Router } from "express";
import { createOrder, listOrders } from "../controllers/orders.controller";

export const ordersRouter = Router();
ordersRouter.get("/", listOrders);
ordersRouter.post("/", createOrder);

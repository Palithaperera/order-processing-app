import { Request, Response } from "express";
import { ordersService } from "../services/orders.service";

export function listOrders(_req: Request, res: Response) {
  res.json(ordersService.list());
}

export function createOrder(req: Request, res: Response) {
  const { customerName, productId } = req.body as {
    customerName: string;
    productId: 1 | 2 | 3 | 4;
  };
  if (!customerName || !productId)
    return res.status(400).json({ message: "Invalid payload" });
  const order = ordersService.create(customerName, productId);
  res.status(201).json(order);
}

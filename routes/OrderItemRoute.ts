import { Router } from "express";

import {
  getOrderItemsByOrderId,
} from "../controllers/OrderItemController";

const router = Router();

router.get("/:o_id", getOrderItemsByOrderId);

export default router;
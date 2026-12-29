import { Router } from "express";

import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
} from "../controllers/CustomerController";

const router = Router();

router.get("/", getAllCustomers);
router.get("/:id", getCustomerById);
router.post("/", createCustomer);
router.put("/:id", updateCustomer);

export default router;
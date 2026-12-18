import { Router } from "express";
import {
  listProducts,
  showProduct,
  listCategories,
} from "../controllers/product.controller.js";

const router = Router();

router.get("/", listProducts);
router.get("/categories", listCategories);
router.get("/:id", showProduct);

export default router;

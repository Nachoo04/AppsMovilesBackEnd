import { Router } from "express";
import {createProduct } from "../controllers/post.controller";
import { getProducts } from "../controllers/get.controller";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);

export default router;

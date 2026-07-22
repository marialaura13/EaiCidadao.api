/* eslint-disable @typescript-eslint/no-var-requires */
import authenticated from "@middlewares/Authenticated";
import { Router } from "express";

import TipoCategoriaController from "../controllers/TipoCategoriaController";

const router = Router();
const tipoCategoriaController = new TipoCategoriaController();

router.use(authenticated);

router.get("/all", tipoCategoriaController.getAll);
router.get("/:id", tipoCategoriaController.getID);

router.post("/create", tipoCategoriaController.create);

export default router;

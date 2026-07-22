/* eslint-disable @typescript-eslint/no-var-requires */
import authenticated from "@middlewares/Authenticated";
import { Router } from "express";

import CategoriaController from "../controllers/CategoriaController";

const router = Router();
const categoriaController = new CategoriaController();
router.use(authenticated);

router.get("/all", categoriaController.getAll);
router.get("/:id", categoriaController.getID);

router.post("/create", categoriaController.create);

router.post("/tipo", categoriaController.getByTipoID);

export default router;

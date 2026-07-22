/* eslint-disable @typescript-eslint/no-var-requires */
import { Router } from "express";

import TipoPerfilController from "../controllers/TipoPerfilController";

const router = Router();
const tipoPerfilController = new TipoPerfilController();

router.get("/all", tipoPerfilController.getAll);
router.get("/:id", tipoPerfilController.getID);

router.post("/create", tipoPerfilController.create);

export default router;

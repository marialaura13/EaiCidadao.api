import { Router } from "express";
import authenticated from "@middlewares/Authenticated";

import OcorrenciaController from "../controllers/OcorrenciaController";

const router = Router();

const ocorrenciaController = new OcorrenciaController();

router.use(authenticated);

router.post("/", ocorrenciaController.create);
router.get("/", ocorrenciaController.findAll);
router.get("/:id", ocorrenciaController.findByID);
router.post("/range", ocorrenciaController.findByRange);

router.delete("/", ocorrenciaController.delete);

router.put("/:id", ocorrenciaController.updateStatus);

export default router;

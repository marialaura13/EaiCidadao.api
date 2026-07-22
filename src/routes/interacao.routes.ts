/* eslint-disable @typescript-eslint/no-var-requires */
import authenticated from "@middlewares/Authenticated";
import { Router } from "express";

import InteracaoController from "../controllers/OcorrenciaInteracaoController";

const router = Router();
const interacaoController = new InteracaoController();

router.use(authenticated);

router.post("/", interacaoController.create);

router.get("/:id", interacaoController.findByOcorrenciaID);

export default router;

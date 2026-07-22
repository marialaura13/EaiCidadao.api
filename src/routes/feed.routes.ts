/* eslint-disable @typescript-eslint/no-var-requires */
import authenticated from "@middlewares/Authenticated";
import { Router } from "express";

import FeedController from "../controllers/FeedController";

const router = Router();
const feedController = new FeedController();
router.use(authenticated);

router.get("/", feedController.geral);
router.get("/top", feedController.top10);

router.post("/region", feedController.getByRegion);
router.post("/user", feedController.getByUser);

export default router;

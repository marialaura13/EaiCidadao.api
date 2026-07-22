import { Router } from "express";

import multer from "multer";
import PerfilController from "../controllers/PerfilController";
import uploadConfig from "@config/upload";

const upload = multer(uploadConfig.multer);
const router = Router();

const perfilController = new PerfilController();

router.post("/", upload.single("Image"), perfilController.create);
router.get("/", perfilController.getAll);
router.get("/:id", perfilController.findByID);

router.patch("/:id/updatelocation", perfilController.updateLocation);
router.patch("/:id/updateDeviceID", perfilController.updateDeviceID);
router.patch(
  "/:id/updateProfilePicture",
  upload.single("Image"),
  perfilController.updatePicture
);

router.patch("/:id/updatePassword", perfilController.updatePassword);
router.put("/:id", perfilController.updateUser);

export default router;

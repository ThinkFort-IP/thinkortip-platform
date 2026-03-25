import express from "express";
import * as careerController from "../controllers/career.controller.js";

const router = express.Router();

/* ADMIN ROUTES */
router.get("/admin/all", careerController.getAllCareersAdmin);
router.post("/", careerController.createCareer);
router.put("/:id", careerController.updateCareer);
router.delete("/:id", careerController.deleteCareer);
router.patch("/open/:id", careerController.openCareer);
router.patch("/close/:id", careerController.closeCareer);

/* PUBLIC ROUTES */
router.get("/", careerController.getCareers);
router.get("/:slug", careerController.getCareerBySlug);

export default router;

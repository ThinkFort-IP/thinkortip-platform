import express from "express";
import * as blogController from "../controllers/blog.controller.js";

const router = express.Router();

/* ADMIN ROUTES */

router.get("/admin/all", blogController.getAllBlogsAdmin);

router.post("/", blogController.createBlog);

router.put("/:id", blogController.updateBlog);

router.delete("/:id", blogController.deleteBlog);

router.patch("/publish/:id", blogController.publishBlog);

router.patch("/unpublish/:id", blogController.unpublishBlog);


/* PUBLIC ROUTES */
router.get("/", blogController.getBlogs);

router.get("/:slug", blogController.getBlogBySlug);

export default router;
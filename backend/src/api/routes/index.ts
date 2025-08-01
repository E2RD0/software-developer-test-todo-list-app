import express from "express";
import authRoutes from "./auth-routes";
import taskRoutes from "./tasks-routes";

const router = express.Router({
  strict: true,
});

router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);

export default router;

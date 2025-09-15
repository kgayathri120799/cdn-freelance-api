import { Router } from "express";
import { FreelancerController } from "../controller/FreelancerController";

const router = Router();

router.post("/", FreelancerController.create);
router.get("/", FreelancerController.getAll);
router.put("/:id", FreelancerController.update);   // 🔹 Update
router.delete("/:id", FreelancerController.delete); // 🔹 Delete

export default router;

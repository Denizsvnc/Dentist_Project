import { Router } from "express";
import { createUser, getAllUsers, login } from "../contoller/userController";
const router = Router();

router.get("/get-all-users", getAllUsers);
router.post("/create-user", createUser);
router.post("/login", login);

export default router;

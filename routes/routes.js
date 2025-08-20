import Controller from "../controller/Controler.js"
import express from "express"

const router = express.Router();

// Show all tasks
router.get("/", Controller.viewList);

// Add a new task
router.post("/task", Controller.AddTask);
router.get("/delete/:id", Controller.deleteTask)
router.get("/update/:id", Controller.update)
router.post("/update/:id", Controller.updateTak)

export default router   
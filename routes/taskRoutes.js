import express from "express";
import Task from "../models/Task.js";
import Project from "../models/Project.js";
import { authMiddleware } from "../utils/auth.js";

const router = express.Router();

// protect all task routes, the user will need to send their JWT to gain access.
router.use(authMiddleware);

// POST /api/projects/:projectId/tasks - create a task
router.post("/projects/:projectId/tasks", async (req, res) => {
    try {
        // find the project by ID
        const getproject = await Project.findById(req.params.projectId);

        // check if the project exists
        if (!getproject) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // check if the logged-in user owns the project
        if (getproject.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to create tasks in this Project."
            });
        }

        // create a new task and relates it with the project
        const task = await Task.create({
            ...req.body,
            project: getproject._id  // `project` comes from the `Task.js` model; each task must store the ID of the project to which it belongs.
        });

        res.status(201).json(task);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
});


export default router;
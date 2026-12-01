import express from 'express'

const router = express.Router()

import Project from '../models/Project.js'
import { authMiddleware } from '../utils/auth.js'

// Apply authMiddleware to all routes in this file
router.use(authMiddleware);


// GET All – Get all projects
// This endpoint should return all the projects that belong to the logged-in user.
router.get('/', async (req, res) => {
    try {
        const getProject = await Project.find({
            user: req.user._id
        });

        res.json(getProject);

    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
});


//return the projects where the user field matches the _id of the currently authenticated user (req.user._id).
// GET /api/project/id 

router.get('/:id', async (req, res) => {

    try {

        //===========================================================
        // GET /:id route project, apply the same ownership check there as well
        //===========================================================
        const getProject = await Project.findById(req.params.id);

        if (!getProject) {
            return res.status(404).json({ message: 'No Project found with this id!' });

        }

        if (getProject.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'User is not authorized to access this Project.' });
        }

        res.json(getProject);
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
});

// POST /api/project - Create a new Project
router.post('/', async (req, res) => {
    try {
        const getProject = await Project.create({
            ...req.body,
            user: req.user._id,
        });

        res.status(201).json(getProject);

    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
});

// PUT /api/project/:id - Update a project
router.put('/:id', async (req, res) => {
    try {


        // This needs an authorization check
        // findByIdAndUpdate(): finds the product and updates it.
        // returnDocument: 'after' : returns the document after updating it.
        // { returnDocument: 'after' } is similar to { new: true }. It returns the updated document.
        const getProject = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!getProject) {
            return res.status(404).json({ message: 'No Project found with this id!' });
        }

        // ==========================================================================
        // return the project where the user field matches the _id of the currently authenticated user (req.user._id)
        // =============================================================================
        if (getProject.user != req.user._id) {
            return res.status(403).json({ message: 'User is not authorized to update this Project' });
        }

        console.log('successfully updated a Project');

        res.json(getProject)
    } catch (err) {
        res.status(500).json(err);
    }
});

// If the user is the owner, delete the project
// If the user is not the owner, return a 403 Forbidden status with an appropriate error message.
// DELETE /api/project/:id - Delete a project 
router.delete('/:id', async (req, res) => {
    try {
        // 
        const getProject = await Project.findById(req.params.id);

        if (!getProject) {
            return res.status(404).json({ message: 'No project found with this id!' });
        }

        //  This needs an authorization check
        if (getProject.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: 'User is not authorized to delete this Project'
            });
        }

        // If the user is the owner, delete the project
        await Project.findByIdAndDelete(req.params.id);

        res.json({ message: 'Project deleted!' });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: error.message
        });
    }
});


export default router;

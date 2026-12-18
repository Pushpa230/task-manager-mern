
const Task = require("../models/Task");

// Create a new task
const createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            status
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all tasks and search tasks
const getTasks = async (req, res) => {
    try {
        const search = req.query.search || "";

        const tasks = await Task.find({
            title: {
                $regex: search,
                $options: "i"
            }
        }).sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, status },
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Export all functions
module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};

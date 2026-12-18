
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const API = "http://localhost:5000/api/tasks";

  // Fetch all tasks and search tasks
  const fetchTasks = async (searchText = search) => {
    try {
      const response = await axios.get(
        `${API}?search=${encodeURIComponent(searchText)}`
      );
      setTasks(response.data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks("");
  }, []);

  // Add or update task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    try {
      if (editId) {
        const currentTask = tasks.find(
          (task) => task._id === editId
        );

        await axios.put(`${API}/${editId}`, {
          title: title.trim(),
          description: description.trim(),
          status: currentTask?.status || "Pending"
        });

        alert("Task updated successfully");
      } else {
        await axios.post(API, {
          title: title.trim(),
          description: description.trim(),
          status: "Pending"
        });

        alert("Task added successfully");
      }

      setTitle("");
      setDescription("");
      setEditId(null);
      setSearch("");
      fetchTasks("");
    } catch (error) {
      alert("Unable to save task. Please try again.");
    }
  };

  // Edit task
  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task._id);
  };

  // Delete task
  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/${id}`);
      alert("Task deleted successfully");
      fetchTasks();
    } catch (error) {
      alert("Unable to delete task");
    }
  };

  // Update task status
  const updateStatus = async (task, newStatus) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        title: task.title,
        description: task.description,
        status: newStatus
      });

      fetchTasks();
    } catch (error) {
      alert("Unable to update task status");
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setTitle("");
    setDescription("");
    setEditId(null);
  };

  // Dashboard counts
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="container">

      <div className="header">
        <h1>Task Manager</h1>
        <p>Organize your work and manage your daily tasks easily.</p>
      </div>

      {/* Dashboard cards */}
      <div className="stats-container">

        <div className="stat-card total">
          <span>Total Tasks</span>
          <h2>{totalTasks}</h2>
        </div>

        <div className="stat-card pending">
          <span>Pending Tasks</span>
          <h2>{pendingTasks}</h2>
        </div>

        <div className="stat-card progress">
          <span>In Progress</span>
          <h2>{inProgressTasks}</h2>
        </div>

        <div className="stat-card completed">
          <span>Completed Tasks</span>
          <h2>{completedTasks}</h2>
        </div>

      </div>

      {/* Add task form */}
      <div className="form-section">
        <h2>{editId ? "Update Your Task" : "Add a New Task"}</h2>

        <input
          type="text"
          placeholder="Enter your task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="add-btn" onClick={addTask}>
          {editId ? "Update Task" : "Add Task"}
        </button>

        {editId && (
          <button className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>

      {/* Search tasks */}
      <div className="search-section">
        <h2>Search Tasks</h2>

        <input
          type="text"
          placeholder="Search task by title..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            fetchTasks(e.target.value);
          }}
        />
      </div>

      {/* Task list */}
      <div className="tasks-section">
        <h2>My Tasks ({tasks.length})</h2>

        {tasks.length === 0 ? (
          <p className="empty-message">No tasks found. Add a new task!</p>
        ) : (
          tasks.map((task) => (
            <div className="task-card" key={task._id}>

              <h3>{task.title}</h3>

              <p>{task.description || "No description provided."}</p>

              <p
                className={`status-badge ${
                  task.status.toLowerCase().replace(" ", "-")
                }`}
              >
                {task.status}
              </p>

              <div className="task-actions">

                <select
                  value={task.status}
                  onChange={(e) =>
                    updateStatus(task, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <button
                  className="edit-btn"
                  onClick={() => editTask(task)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}
      </div>

      <footer>
        <p>Task Manager | MERN Stack Project</p>
      </footer>

    </div>
  );
}

export default App;

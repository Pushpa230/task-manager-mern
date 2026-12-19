# MERN Stack Task Manager

## Project Description

This is a simple Task Manager application developed using the MERN Stack. This application helps users manage their daily tasks efficiently with a simple and user-friendly interface.

## Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Search tasks by title
- Update task status
- Dashboard with task counts
- Form validation
- MongoDB database integration

## Technologies Used

- MongoDB
- Express.js
- React.js
- Node.js
- Mongoose
- Axios
- JavaScript
- HTML
- CSS
- Vite

## Project Structure

- `backend` – Backend API and database operations
- `frontend` – React user interface

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/Pushpa230/task-manager-mern.git
cd task-manager-mern
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open this URL in your browser:

http://localhost:5173/

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Author

Pushpa Dahikamble

## GitHub Repository

https://github.com/Pushpa230/task-manager-mern

This is to check if its working or not 
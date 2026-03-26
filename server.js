const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require ("dotenv")

mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_URL}`)

dotenv.config();

const app = express();
const PORT = 3001;


app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, text: "Buy milk", completed: false },
  { id: 2, text: "Walk dog", completed: false },
  { id: 3, text: "Do laundry", completed: false }
];

app.get("/", (req, res) => {
  res.status(200).send("Server is running");
});

app.get("/tasks", (req, res) => {
  res.status(200).send({ tasks });
});

app.post("/tasks", (req, res) => {
  const newTask = {
    id: Date.now(),
    text: req.body.text,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).send({ task: newTask });
});

app.delete("/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  tasks = tasks.filter((task) => {
    return task.id !== taskId;
  });

  res.status(204).send();
});

app.patch("/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  const updatedTask = tasks.find((task) => {
    return task.id === taskId;
  });

  res.status(200).send({ task: updatedTask });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

import express from "express";

const app = express();

app.use(express.json());

// GET all users
app.get("/users", async (req, res) => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      return res.status(500).json({ error: "Failed to fetch users" });
    }

    const users = await response.json();
    res.json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET user by ID
app.get("/users/:id", async (req, res) => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${req.params.id}`
    );

    if (!response.ok) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = await response.json();
    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

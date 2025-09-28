const express = require("express");
const mongoose = require("mongoose");
const User = require("./userModel");

const app = express();
const PORT = 3000;
app.use(express.json());

if (mongoose.connection.readyState === 0) {
  const mongoUri = process.env.NODE_ENV === 'test' 
    ? 'mongodb://localhost:27017/crudapp_test'
    : 'mongodb://localhost:27017/crudapp';
    
  mongoose.connect(mongoUri)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));
}

app.get("/", (req, res) => {
  res.json({
    message: "Hello the server is running with MangoDB!",
    timestap: new Date().toISOStrin,
  });
});

app.get("/test-user", async (req, res) => {
  try {
    const user = new User({
      name: "John Doe",
      email: "jhon@example.com",
      age: 30,
      city: "New York",
    });
    const savedUser = await user.save();
    res.json({ message: "Test user created!", user: savedUser });
  } catch (error) {
    res.json({ message: "Error creating user", error: error });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();

    res.status(201).json({
      success: true,
      message: "User created successfully",
      id: savedUser.id,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating user",
      error: error.message,
    });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      message: "User fetched successfully",
      user: users,
      count: users.length,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Unable to fetch user data",
      error: error.message,
    });
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user",
      error: error.message,
    });
  }
});

app.put("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        messsage: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating user",
      error: error.message,
    });
  }
});

app.patch("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating user",
      error: error.message,
    });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error deleting user",
      error: error.message,
    });
  }
});

// app.listen(PORT, () => {
//   console.log(`Server is running on the http://localhost:${PORT}`);
// });

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on the http://localhost:${PORT}`);
  });
}


module.exports = app;
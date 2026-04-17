const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log("DB Connected"));

// schema
const Student = mongoose.model('Student', {
  name: String,
  email: String
});

// POST
app.post('/addUser', async (req, res) => {
  const data = await new Student(req.body).save();
  res.json(data);
});

// GET
app.get('/getUsers', async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// PUT
app.put('/updateUser/:id', async (req, res) => {
  const data = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

// DELETE
app.delete('/deleteUser/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running"));
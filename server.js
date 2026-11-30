import { fileURLToPath } from 'node:url';
import express from 'express';
import connectDB from './db.js';
import Student from './student.model.js';

const app = express();
const PORT = process.env.PORT || 3000;
const indexPath = fileURLToPath(new URL('./index.html', import.meta.url));

app.use(express.json());

// quick helper so we don't repeat ValidationError / bad id checks in every route
const sendError = (res, err) => {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: 'Validation error', errors });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid student ID format' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Server error', error: err.message });
};

app.get('/', (req, res) => {
  res.sendFile(indexPath);
});

app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    sendError(res, err);
  }
});

app.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json(student);
  } catch (err) {
    sendError(res, err);
  }
});

app.post('/students', async (req, res) => {
  try {
    const createdStudent = await Student.create(req.body);
    res.status(201).json(createdStudent);
  } catch (err) {
    sendError(res, err);
  }
});

app.put('/students/:id', async (req, res) => {
  try {
    // runValidators is off by default on updates in mongoose, keep it on here
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json(updatedStudent);
  } catch (err) {
    sendError(res, err);
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (err) {
    sendError(res, err);
  }
});

// connect to mongo first, then open the port
const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
};

start();

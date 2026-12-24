const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/studentDB';

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Mongoose Schema for Student (exactly 4 fields)
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      validate: {
        validator: (value) => value.length > 0,
        message: 'Name cannot be empty',
      },
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      validate: {
        validator: (value) => value > 0,
        message: 'Age must be a positive number',
      },
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true,
      validate: {
        validator: (value) => value.length > 0,
        message: 'Course cannot be empty',
      },
    },
    branch: {
      type: String,
      required: [true, 'Branch is required'],
      trim: true,
      validate: {
        validator: (value) => value.length > 0,
        message: 'Branch cannot be empty',
      },
    },
  },
  {
    collection: 'students',
  }
);

// Mongoose Model named Student using collection "students"
const Student = mongoose.model('Student', studentSchema, 'students');

// CREATE - Add a new student
app.post('/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();
    return res.status(201).json(savedStudent);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        error: 'Validation failed',
        details: messages,
      });
    }
    return res.status(500).json({
      error: 'Failed to create student',
      details: error.message,
    });
  }
});

// READ - Get all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({
      error: 'Failed to retrieve students',
      details: error.message,
    });
  }
});

// UPDATE - Update an existing student by ID
app.put('/students/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      error: 'Invalid student ID format',
    });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        error: 'Student not found',
      });
    }

    return res.status(200).json(updatedStudent);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        error: 'Validation failed',
        details: messages,
      });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({
        error: 'Invalid student ID or field value',
        details: error.message,
      });
    }
    return res.status(500).json({
      error: 'Failed to update student',
      details: error.message,
    });
  }
});

// DELETE - Delete a student by ID
app.delete('/students/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      error: 'Invalid student ID format',
    });
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        error: 'Student not found',
      });
    }

    return res.status(200).json({
      message: 'Student deleted successfully',
      student: deletedStudent,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        error: 'Invalid student ID format',
        details: error.message,
      });
    }
    return res.status(500).json({
      error: 'Failed to delete student',
      details: error.message,
    });
  }
});

// Connect to MongoDB before starting the Express server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB (studentDB)');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });

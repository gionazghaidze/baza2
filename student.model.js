import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      minlength: [2, 'Name must be at least 2 characters long'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [16, 'Age must be at least 16'],
      max: [100, 'Age must be 100 or less'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    role: {
      title: {
        type: String,
        trim: true,
        // optional: student, job, person, or anything else
      },
      rating: {
        type: Number,
        min: [0, 'Rating must be at least 0'],
        max: [10, 'Rating must be 10 or less'],
        // optional: 0-10 balance rating attached to the role
      },
    },
  },
  {
    timestamps: true,
    collection: 'students',
  }
);

const Student = mongoose.model('Student', studentSchema, 'students');

export default Student;

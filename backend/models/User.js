// models/User.js
import mongoose from 'mongoose';

const { Schema } = mongoose;

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  location: {
    type: String,
  },
  role: {
    type: String,
    enum: ['Community', 'Restaurant', 'Consumer'], // ✅ restrict allowed values
    required: true, // ✅ role must be provided
  },
});

export default mongoose.model('User', UserSchema);

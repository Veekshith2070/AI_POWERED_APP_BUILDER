import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,//every user should have a name
  },
  email: {
    type: String,
    required: true,//every user should have an email
    unique: true //email should be unique for each user
  },
  password: {
    type: String,
    required: true,//every user should have a password
    minlength: 6
  },
  lastLogin: {
    type: Date,
    default: Date.now //set the default value to the current date and time
  },
  createdAt: {
    type: Date,
    default: Date.now //set the default value to the current date and time
  }
});
const User = mongoose.model('User', userSchema);
export default User;
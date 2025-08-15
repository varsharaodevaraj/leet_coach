import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { 
    type: String, 
    index: true 
  },
  name: String,
  provider: { 
    type: String, 
    default: 'anonymous' 
  }
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
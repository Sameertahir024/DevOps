import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({

  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  role: {
    type: String,
    enum: ['user', 'admin', ],
    default: 'user',
    required: [true, 'Role is required']
  },
 

  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,  
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },

  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    validate: {
      validator: function(v) {
        return /^\+\d{1,4}\d{6,14}$/.test(v);
      },
      message: 'Please enter a valid phone number with country code'
    }
  },
  biologicalSex: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: [true, 'Biological sex is required']
  },
  languages: [{
    type: String,
    enum: ['English', 'Spanish', 'French', 'German', 'Chinese', 'Arabic']
  }],
  isVerify:{
    type:Boolean

  },

  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
  },

}, {
  timestamps: true 
});

const User = mongoose.model('User', userSchema);
export default User
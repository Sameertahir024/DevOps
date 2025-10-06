import mongoose from "mongoose";
const DetailSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
    unique: true
  },

  fieldOfSpecialization: [{
    type: String,
    enum: [
      'Cardiology', 
      'Neurology', 
      'Other'
    ],
    required: [true, 'At least one specialization is required'], 
  }],
  
  subSpeciality: [{
    type: String,
    enum: [
      'Pediatric',
      'Geriatric',
      'Other'
    ]
  }],

  certificationName: {
    type: String,
    required: [true, 'Certification name is required'],
  },
  instituteName: {
    type: String,
    required: [true, 'Institute name is required'],
  },
  yearOfCertification: {
    type: Date,
    required: [true, 'Year of certification is required'],
   
  },
  educationAttachment: {
    type: String, // file upload
  },

  institute: {
    type: String,
    required: [true, 'Institute name is required'],

  },
  fromDate: {
    type: Date,
    required: [true, 'Start date is required'],
  
  },
  toDate: {
    type: Date,
   
  },

  experienceAttachment: {
    type: String, // file upload
   
  },
  country: {
    type: String,
    enum: [
      'India', 'Pakistan', 'Australia', 
    ],
    required: [true, 'Country is required']
  },

  state: {
    type: String,
    required: [true, 'State is required'],
  },
 
  licenseAttachment: {
    type: String, // file upload
  },

  isRejected: {
    type: Boolean,
    default: false
  },
  reason: {
    type: String, 
  },
  
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'under_review'],
    default: 'pending'
  },
  verifiedAt: {
    type: Date
  },

  yearsOfExperience: {
    type: Number,
    min: [0, 'Years of experience cannot be negative'],
    max: [60, 'Years of experience seems unrealistic']
  },
 
}, {
  timestamps: true,
});

const OnBoardDetail = mongoose.model('OnBoardDetail', DetailSchema);
export default OnBoardDetail
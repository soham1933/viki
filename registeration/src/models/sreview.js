import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comments: {
    type: String,
    required: true
  },
  strengths: [String],
  areasForImprovement: [String],
  dateConducted: {
    type: Date,
    default: Date.now
  },
  whatsappSent: {
    type: Boolean,
    default: false
  },
  whatsappSentAt: Date
}, {
  timestamps: true
});

export default mongoose.model('Review', reviewSchema);
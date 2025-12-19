import mongoose from 'mongoose';

const accountSchema = new mongoose.Schema(
  {
    createdBy: {
      _id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      email: {
        type: String,
        required: true,
      },
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    file: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: Enum,
      default: 'submitted',
      trim: true,
    },
  },
  { timestamps: true }
);

// Index untuk mempercepat pencarian
accountSchema.index({ 'createdBy._id': 1 });

const Ticket = mongoose.model('Ticket', accountSchema, 'Ticket');

export default Account;


import mongoose, { Document, Schema } from 'mongoose';

export interface IIssue extends Document {
  property: mongoose.Types.ObjectId;
  sessionId: string;
  guestName?: string;
  title: string;
  description: string;
  category: 'maintenance' | 'appliance' | 'access' | 'cleanliness' | 'noise' | 'other';
  severity: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  images: string[];
  location?: string;
  reportedAt: Date;
  resolvedAt?: Date;
  notes: string[];
  createdAt: Date;
  updatedAt: Date;
}

const issueSchema = new Schema<IIssue>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    sessionId: {
      type: String,
      required: true,
    },
    guestName: { type: String },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['maintenance', 'appliance', 'access', 'cleanliness', 'noise', 'other'],
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium',
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'resolved', 'closed'],
      default: 'open',
    },
    images: [{ type: String }],
    location: { type: String },
    reportedAt: {
      type: Date,
      default: Date.now,
    },
    resolvedAt: { type: Date },
    notes: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IIssue>('Issue', issueSchema);

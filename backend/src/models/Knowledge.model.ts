import mongoose, { Document, Schema } from 'mongoose';

export interface IKnowledge extends Document {
  property: mongoose.Types.ObjectId;
  title: string;
  content: string;
  type: 'text' | 'pdf' | 'image' | 'video' | 'manual';
  category: 'appliances' | 'wifi' | 'rules' | 'local-info' | 'emergency' | 'other';
  fileUrl?: string;
  fileType?: string;
  fileSize?: number;
  extractedText?: string;
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const knowledgeSchema = new Schema<IKnowledge>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['text', 'pdf', 'image', 'video', 'manual'],
      required: true,
    },
    category: {
      type: String,
      enum: ['appliances', 'wifi', 'rules', 'local-info', 'emergency', 'other'],
      default: 'other',
    },
    fileUrl: { type: String },
    fileType: { type: String },
    fileSize: { type: Number },
    extractedText: { type: String },
    tags: [{ type: String }],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IKnowledge>('Knowledge', knowledgeSchema);

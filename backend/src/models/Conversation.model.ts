import mongoose, { Document, Schema } from 'mongoose';

export interface IMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  imageUrl?: string;
  audioUrl?: string;
  language?: string;
}

export interface IConversation extends Document {
  property: mongoose.Types.ObjectId;
  sessionId: string;
  guestName?: string;
  guestLanguage: string;
  messages: IMessage[];
  metadata: {
    deviceType?: string;
    userAgent?: string;
    ipAddress?: string;
  };
  isActive: boolean;
  startedAt: Date;
  lastMessageAt: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    role: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    imageUrl: { type: String },
    audioUrl: { type: String },
    language: { type: String },
  },
  { _id: false }
);

const conversationSchema = new Schema<IConversation>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    sessionId: {
      type: String,
      required: true,
      unique: true,
    },
    guestName: { type: String },
    guestLanguage: {
      type: String,
      default: 'fr',
    },
    messages: [messageSchema],
    metadata: {
      deviceType: { type: String },
      userAgent: { type: String },
      ipAddress: { type: String },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IConversation>('Conversation', conversationSchema);

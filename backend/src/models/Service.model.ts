import mongoose, { Document, Schema } from 'mongoose';

export interface IService extends Document {
  property: mongoose.Types.ObjectId;
  name: string;
  description: string;
  category: 'breakfast' | 'spa' | 'transport' | 'activities' | 'cleaning' | 'other';
  price: number;
  currency: string;
  duration?: string;
  availability: string[];
  images: string[];
  isActive: boolean;
  bookingRequired: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IServiceBooking extends Document {
  service: mongoose.Types.ObjectId;
  property: mongoose.Types.ObjectId;
  guestName: string;
  guestContact?: string;
  sessionId: string;
  date: Date;
  time?: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const serviceSchema = new Schema<IService>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    name: {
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
      enum: ['breakfast', 'spa', 'transport', 'activities', 'cleaning', 'other'],
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'EUR',
    },
    duration: { type: String },
    availability: [{ type: String }],
    images: [{ type: String }],
    isActive: {
      type: Boolean,
      default: true,
    },
    bookingRequired: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const serviceBookingSchema = new Schema<IServiceBooking>(
  {
    service: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    property: {
      type: Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    guestName: {
      type: String,
      required: true,
    },
    guestContact: { type: String },
    sessionId: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: { type: String },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
    notes: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Service = mongoose.model<IService>('Service', serviceSchema);
export const ServiceBooking = mongoose.model<IServiceBooking>('ServiceBooking', serviceBookingSchema);

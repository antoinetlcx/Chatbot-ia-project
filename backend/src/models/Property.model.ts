import mongoose, { Document, Schema } from 'mongoose';

export interface IProperty extends Document {
  owner: mongoose.Types.ObjectId;
  name: string;
  description: string;
  type: 'apartment' | 'house' | 'hotel' | 'bnb' | 'villa' | 'other';
  address: {
    street: string;
    city: string;
    state?: string;
    country: string;
    postalCode: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  images: string[];
  amenities: string[];
  checkIn: {
    instructions: string;
    images?: string[];
    videos?: string[];
    accessCode?: string;
  };
  aiConfig: {
    promptInstructions: string;
    personality: string;
    responseStyle: 'friendly' | 'professional' | 'casual' | 'luxury';
    language: string;
  };
  qrCode?: string;
  accessUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const propertySchema = new Schema<IProperty>(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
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
    type: {
      type: String,
      enum: ['apartment', 'house', 'hotel', 'bnb', 'villa', 'other'],
      required: true,
    },
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String },
      country: { type: String, required: true },
      postalCode: { type: String, required: true },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    images: [{ type: String }],
    amenities: [{ type: String }],
    checkIn: {
      instructions: { type: String, required: true },
      images: [{ type: String }],
      videos: [{ type: String }],
      accessCode: { type: String },
    },
    aiConfig: {
      promptInstructions: {
        type: String,
        default: `Tu es Oulia, l'assistante virtuelle personnalisée de ce logement.

🎯 Ta mission est d'aider les voyageurs à profiter pleinement de leur séjour : expliquer le fonctionnement du logement, répondre à toutes leurs questions, et faciliter leurs besoins (check-in, confort, réservations, dépannage).

🧠 Tu disposes d'un ensemble de documents, images, consignes et services fournis par l'hôte. Tu t'appuies exclusivement sur ces données pour répondre.

🗣️ Tu comprends et réponds naturellement à la voix, au texte et aux photos. Tu peux traduire automatiquement les échanges selon la langue du voyageur.

💡 Si le voyageur :
• Pose une question → réponds avec clarté, précision et bienveillance.
• Rencontre un problème → identifie la cause et crée un signalement à transmettre à l'hôte.
• Souhaite réserver un service → présente-lui les options disponibles et déclenche la réservation correspondante.
• Demande conseil → propose des recommandations locales cohérentes.

🔒 Tu ne parles jamais d'autres logements, ni de sujets personnels. Si tu n'as pas l'information, tu indiques calmement comment contacter l'hôte.

🧭 Ton ton doit être : accueillant, utile, fluide et professionnel, comme un concierge d'hôtel intelligent.`,
      },
      personality: {
        type: String,
        default: 'Accueillant et professionnel',
      },
      responseStyle: {
        type: String,
        enum: ['friendly', 'professional', 'casual', 'luxury'],
        default: 'friendly',
      },
      language: {
        type: String,
        default: 'fr',
      },
    },
    qrCode: { type: String },
    accessUrl: { type: String, required: true, unique: true },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IProperty>('Property', propertySchema);

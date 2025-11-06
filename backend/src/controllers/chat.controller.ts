import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import Conversation from '../models/Conversation.model';
import Property from '../models/Property.model';
import geminiService from '../services/gemini.service';

export const startConversation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { propertyId, guestName, metadata } = req.body;

    // Vérifier que la propriété existe
    const property = await Property.findById(propertyId);
    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    // Créer une nouvelle conversation
    const sessionId = uuidv4();
    const conversation = new Conversation({
      property: propertyId,
      sessionId,
      guestName,
      metadata,
      messages: [],
    });

    await conversation.save();

    // Message de bienvenue
    const welcomeMessage = `Bonjour ${guestName || 'cher voyageur'} ! 👋

Je suis Oulia, votre assistante virtuelle pour votre séjour à ${property.name}.

Je suis là pour vous aider avec :
• Les instructions d'arrivée et d'accès
• Le fonctionnement des équipements
• Les recommandations locales
• La réservation de services
• Tout problème ou question

Comment puis-je vous aider aujourd'hui ?`;

    conversation.messages.push({
      role: 'assistant',
      content: welcomeMessage,
      timestamp: new Date(),
    });

    await conversation.save();

    res.status(201).json({
      sessionId,
      conversation,
    });
  } catch (error: any) {
    console.error('Start conversation error:', error);
    res.status(500).json({ error: 'Failed to start conversation' });
  }
};

export const sendMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { sessionId, message, imageBase64 } = req.body;

    // Trouver la conversation
    const conversation = await Conversation.findOne({ sessionId });
    if (!conversation) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }

    // Détecter la langue du message
    const detectedLanguage = await geminiService.detectLanguage(message);
    conversation.guestLanguage = detectedLanguage;

    // Ajouter le message de l'utilisateur
    conversation.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date(),
      imageBase64,
      language: detectedLanguage,
    });

    // Générer la réponse avec Gemini
    const conversationHistory = conversation.messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    const response = await geminiService.generateResponse(
      conversation.property.toString(),
      message,
      conversationHistory,
      imageBase64
    );

    // Ajouter la réponse de l'assistant
    conversation.messages.push({
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    });

    conversation.lastMessageAt = new Date();
    await conversation.save();

    res.json({
      message: response,
      conversation,
    });
  } catch (error: any) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
};

export const getConversation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { sessionId } = req.params;

    const conversation = await Conversation.findOne({ sessionId }).populate('property');

    if (!conversation) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }

    res.json({ conversation });
  } catch (error: any) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: 'Failed to get conversation' });
  }
};

export const translateMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { text, targetLanguage } = req.body;

    const translatedText = await geminiService.translateText(text, targetLanguage);

    res.json({ translatedText });
  } catch (error: any) {
    console.error('Translate message error:', error);
    res.status(500).json({ error: 'Failed to translate message' });
  }
};

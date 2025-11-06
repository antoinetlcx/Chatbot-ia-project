import { GoogleGenerativeAI } from '@google/generative-ai';
import Property from '../models/Property.model';
import Knowledge from '../models/Knowledge.model';
import { Service } from '../models/Service.model';

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  }

  /**
   * Génère une réponse du chatbot basée sur le contexte de la propriété
   */
  async generateResponse(
    propertyId: string,
    userMessage: string,
    conversationHistory: Array<{ role: string; content: string }>,
    imageBase64?: string
  ): Promise<string> {
    try {
      // Récupérer la propriété et sa configuration
      const property = await Property.findById(propertyId);
      if (!property) {
        throw new Error('Property not found');
      }

      // Récupérer la base de connaissances
      const knowledgeBase = await Knowledge.find({
        property: propertyId,
        isActive: true,
      });

      // Récupérer les services disponibles
      const services = await Service.find({
        property: propertyId,
        isActive: true,
      });

      // Construire le contexte complet
      const context = this.buildContext(property, knowledgeBase, services);

      // Construire l'historique de conversation
      const historyText = conversationHistory
        .slice(-10) // Garder seulement les 10 derniers messages
        .map((msg) => `${msg.role === 'user' ? 'Voyageur' : 'Oulia'}: ${msg.content}`)
        .join('\n');

      // Construire le prompt complet
      const fullPrompt = `${context}

HISTORIQUE DE LA CONVERSATION:
${historyText}

NOUVEAU MESSAGE DU VOYAGEUR:
${userMessage}

INSTRUCTIONS:
- Réponds UNIQUEMENT en te basant sur les informations fournies ci-dessus
- Si tu n'as pas l'information, propose de contacter l'hôte
- Sois précis, utile et accueillant
- Si le voyageur signale un problème, identifie-le clairement
- Si le voyageur veut réserver un service, présente les options disponibles
`;

      // Générer la réponse
      let result;
      if (imageBase64) {
        // Avec image
        result = await this.model.generateContent([
          fullPrompt,
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: imageBase64,
            },
          },
        ]);
      } else {
        // Seulement texte
        result = await this.model.generateContent(fullPrompt);
      }

      const response = result.response;
      return response.text();
    } catch (error: any) {
      console.error('Gemini API error:', error);
      throw new Error(`Failed to generate response: ${error.message}`);
    }
  }

  /**
   * Analyse une image pour identifier un objet ou un problème
   */
  async analyzeImage(imageBase64: string, question?: string): Promise<string> {
    try {
      const prompt = question
        ? `Analyse cette image et réponds à la question: ${question}`
        : "Décris ce que tu vois dans cette image de manière détaillée et utile pour un voyageur dans un logement.";

      const result = await this.model.generateContent([
        prompt,
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageBase64,
          },
        },
      ]);

      const response = result.response;
      return response.text();
    } catch (error: any) {
      console.error('Image analysis error:', error);
      throw new Error(`Failed to analyze image: ${error.message}`);
    }
  }

  /**
   * Détecte la langue d'un texte
   */
  async detectLanguage(text: string): Promise<string> {
    try {
      const prompt = `Détecte la langue du texte suivant et réponds UNIQUEMENT avec le code ISO 639-1 (ex: "fr", "en", "es", etc.):

${text}`;

      const result = await this.model.generateContent(prompt);
      const response = result.response.text().trim().toLowerCase();

      // Valider que c'est un code de langue valide
      if (response.length === 2) {
        return response;
      }

      return 'fr'; // Par défaut français
    } catch (error) {
      console.error('Language detection error:', error);
      return 'fr';
    }
  }

  /**
   * Traduit un texte dans une langue cible
   */
  async translateText(text: string, targetLanguage: string): Promise<string> {
    try {
      const languageNames: Record<string, string> = {
        fr: 'français',
        en: 'anglais',
        es: 'espagnol',
        de: 'allemand',
        it: 'italien',
        pt: 'portugais',
        ru: 'russe',
        zh: 'chinois',
        ja: 'japonais',
        ar: 'arabe',
      };

      const targetLangName = languageNames[targetLanguage] || targetLanguage;

      const prompt = `Traduis le texte suivant en ${targetLangName}. Réponds UNIQUEMENT avec la traduction, sans explication:

${text}`;

      const result = await this.model.generateContent(prompt);
      return result.response.text().trim();
    } catch (error: any) {
      console.error('Translation error:', error);
      throw new Error(`Failed to translate text: ${error.message}`);
    }
  }

  /**
   * Construit le contexte pour l'IA
   */
  private buildContext(property: any, knowledgeBase: any[], services: any[]): string {
    let context = `${property.aiConfig.promptInstructions}

INFORMATIONS SUR LE LOGEMENT:
Nom: ${property.name}
Type: ${property.type}
Description: ${property.description}
Adresse: ${property.address.street}, ${property.address.city}, ${property.address.country}

ÉQUIPEMENTS:
${property.amenities.join(', ')}

INSTRUCTIONS CHECK-IN:
${property.checkIn.instructions}
${property.checkIn.accessCode ? `Code d'accès: ${property.checkIn.accessCode}` : ''}

BASE DE CONNAISSANCES:
`;

    // Ajouter les connaissances
    knowledgeBase.forEach((kb) => {
      context += `\n[${kb.category.toUpperCase()}] ${kb.title}:\n${kb.content}\n`;
      if (kb.extractedText) {
        context += `Contenu extrait: ${kb.extractedText.substring(0, 500)}...\n`;
      }
    });

    // Ajouter les services
    if (services.length > 0) {
      context += `\nSERVICES DISPONIBLES:\n`;
      services.forEach((service) => {
        context += `- ${service.name} (${service.category}): ${service.description} - ${service.price} ${service.currency}\n`;
      });
    }

    return context;
  }

  /**
   * Extrait le texte d'un PDF ou document
   */
  async extractTextFromDocument(fileBuffer: Buffer, fileType: string): Promise<string> {
    // Cette fonctionnalité nécessiterait une bibliothèque supplémentaire comme pdf-parse
    // Pour l'instant, retourne un placeholder
    return 'Extraction de texte à implémenter avec pdf-parse ou similaire';
  }
}

export default new GeminiService();

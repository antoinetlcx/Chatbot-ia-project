import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import Property from '../models/Property.model';
import Conversation from '../models/Conversation.model';
import Issue from '../models/Issue.model';
import { ServiceBooking } from '../models/Service.model';

export const getPropertyAnalytics = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { propertyId } = req.params;

    // Vérifier que la propriété appartient à l'utilisateur
    const property = await Property.findOne({
      _id: propertyId,
      owner: req.user!._id,
    });

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    // Statistiques des conversations
    const conversations = await Conversation.find({ property: propertyId });
    const totalConversations = conversations.length;
    const activeConversations = conversations.filter((c) => c.isActive).length;

    // Calculer le nombre total de messages
    const totalMessages = conversations.reduce((sum, conv) => sum + conv.messages.length, 0);

    // Langues utilisées
    const languageStats: Record<string, number> = {};
    conversations.forEach((conv) => {
      languageStats[conv.guestLanguage] = (languageStats[conv.guestLanguage] || 0) + 1;
    });

    // Questions fréquentes (analyse des messages utilisateurs)
    const userMessages = conversations.flatMap((conv) =>
      conv.messages.filter((msg) => msg.role === 'user').map((msg) => msg.content)
    );

    // Statistiques des problèmes
    const issues = await Issue.find({ property: propertyId });
    const issuesByCategory: Record<string, number> = {};
    const issuesBySeverity: Record<string, number> = {};
    const issuesByStatus: Record<string, number> = {};

    issues.forEach((issue) => {
      issuesByCategory[issue.category] = (issuesByCategory[issue.category] || 0) + 1;
      issuesBySeverity[issue.severity] = (issuesBySeverity[issue.severity] || 0) + 1;
      issuesByStatus[issue.status] = (issuesByStatus[issue.status] || 0) + 1;
    });

    // Statistiques des réservations
    const bookings = await ServiceBooking.find({ property: propertyId });
    const totalRevenue = bookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
    const bookingsByStatus: Record<string, number> = {};

    bookings.forEach((booking) => {
      bookingsByStatus[booking.status] = (bookingsByStatus[booking.status] || 0) + 1;
    });

    res.json({
      analytics: {
        conversations: {
          total: totalConversations,
          active: activeConversations,
          totalMessages,
        },
        languages: languageStats,
        issues: {
          total: issues.length,
          byCategory: issuesByCategory,
          bySeverity: issuesBySeverity,
          byStatus: issuesByStatus,
        },
        bookings: {
          total: bookings.length,
          totalRevenue,
          byStatus: bookingsByStatus,
        },
        topUserQuestions: userMessages.slice(0, 10), // Top 10 questions
      },
    });
  } catch (error: any) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Failed to get analytics' });
  }
};

export const getDashboardStats = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!._id;

    // Récupérer toutes les propriétés de l'utilisateur
    const properties = await Property.find({ owner: userId });
    const propertyIds = properties.map((p) => p._id);

    // Statistiques globales
    const totalConversations = await Conversation.countDocuments({
      property: { $in: propertyIds },
    });

    const totalIssues = await Issue.countDocuments({
      property: { $in: propertyIds },
      status: { $in: ['open', 'in-progress'] },
    });

    const totalBookings = await ServiceBooking.countDocuments({
      property: { $in: propertyIds },
    });

    const pendingBookings = await ServiceBooking.countDocuments({
      property: { $in: propertyIds },
      status: 'pending',
    });

    res.json({
      stats: {
        totalProperties: properties.length,
        totalConversations,
        openIssues: totalIssues,
        totalBookings,
        pendingBookings,
      },
    });
  } catch (error: any) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Failed to get dashboard stats' });
  }
};

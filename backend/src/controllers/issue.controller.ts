import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import Issue from '../models/Issue.model';
import Property from '../models/Property.model';
import { io } from '../server';

export const reportIssue = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      propertyId,
      sessionId,
      guestName,
      title,
      description,
      category,
      severity,
      location,
    } = req.body;

    const images: string[] = [];
    if (req.files && Array.isArray(req.files)) {
      req.files.forEach((file: any) => {
        images.push(`/uploads/${file.filename}`);
      });
    }

    const issue = new Issue({
      property: propertyId,
      sessionId,
      guestName,
      title,
      description,
      category,
      severity,
      location,
      images,
    });

    await issue.save();

    // Notifier l'hôte via WebSocket
    io.to(`property-${propertyId}`).emit('new-issue', {
      issue,
    });

    res.status(201).json({
      message: 'Issue reported successfully',
      issue,
    });
  } catch (error: any) {
    console.error('Report issue error:', error);
    res.status(500).json({ error: 'Failed to report issue' });
  }
};

export const getIssuesByProperty = async (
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

    const issues = await Issue.find({ property: propertyId }).sort({
      reportedAt: -1,
    });

    res.json({ issues });
  } catch (error: any) {
    console.error('Get issues error:', error);
    res.status(500).json({ error: 'Failed to get issues' });
  }
};

export const updateIssueStatus = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;

    const issue = await Issue.findById(id).populate('property');

    if (!issue) {
      res.status(404).json({ error: 'Issue not found' });
      return;
    }

    const property: any = issue.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    issue.status = status;
    if (note) {
      issue.notes.push(note);
    }
    if (status === 'resolved' || status === 'closed') {
      issue.resolvedAt = new Date();
    }

    await issue.save();

    res.json({
      message: 'Issue status updated successfully',
      issue,
    });
  } catch (error: any) {
    console.error('Update issue status error:', error);
    res.status(500).json({ error: 'Failed to update issue status' });
  }
};

export const deleteIssue = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const issue = await Issue.findById(id).populate('property');

    if (!issue) {
      res.status(404).json({ error: 'Issue not found' });
      return;
    }

    const property: any = issue.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    await issue.deleteOne();

    res.json({ message: 'Issue deleted successfully' });
  } catch (error: any) {
    console.error('Delete issue error:', error);
    res.status(500).json({ error: 'Failed to delete issue' });
  }
};

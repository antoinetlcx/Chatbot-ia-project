import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import Knowledge from '../models/Knowledge.model';
import Property from '../models/Property.model';

export const createKnowledge = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId, title, content, type, category, tags } = req.body;

    // Vérifier que la propriété appartient à l'utilisateur
    const property = await Property.findOne({
      _id: propertyId,
      owner: req.user!._id,
    });

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    // Gérer les fichiers uploadés
    let fileUrl, fileType, fileSize;
    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
      fileType = req.file.mimetype;
      fileSize = req.file.size;
    }

    const knowledge = new Knowledge({
      property: propertyId,
      title,
      content,
      type,
      category,
      tags,
      fileUrl,
      fileType,
      fileSize,
    });

    await knowledge.save();

    res.status(201).json({
      message: 'Knowledge created successfully',
      knowledge,
    });
  } catch (error: any) {
    console.error('Create knowledge error:', error);
    res.status(500).json({ error: 'Failed to create knowledge' });
  }
};

export const getKnowledgeByProperty = async (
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

    const knowledge = await Knowledge.find({ property: propertyId }).sort({
      createdAt: -1,
    });

    res.json({ knowledge });
  } catch (error: any) {
    console.error('Get knowledge error:', error);
    res.status(500).json({ error: 'Failed to get knowledge' });
  }
};

export const updateKnowledge = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Vérifier que la knowledge existe et appartient à une propriété de l'utilisateur
    const knowledge = await Knowledge.findById(id).populate('property');

    if (!knowledge) {
      res.status(404).json({ error: 'Knowledge not found' });
      return;
    }

    const property: any = knowledge.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    // Mise à jour
    Object.assign(knowledge, req.body);
    await knowledge.save();

    res.json({
      message: 'Knowledge updated successfully',
      knowledge,
    });
  } catch (error: any) {
    console.error('Update knowledge error:', error);
    res.status(500).json({ error: 'Failed to update knowledge' });
  }
};

export const deleteKnowledge = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const knowledge = await Knowledge.findById(id).populate('property');

    if (!knowledge) {
      res.status(404).json({ error: 'Knowledge not found' });
      return;
    }

    const property: any = knowledge.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    await knowledge.deleteOne();

    res.json({ message: 'Knowledge deleted successfully' });
  } catch (error: any) {
    console.error('Delete knowledge error:', error);
    res.status(500).json({ error: 'Failed to delete knowledge' });
  }
};

import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import Property from '../models/Property.model';
import User from '../models/User.model';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';

export const createProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      name,
      description,
      type,
      address,
      amenities,
      checkIn,
      aiConfig,
    } = req.body;

    // Générer un URL unique pour la propriété
    const uniqueId = uuidv4();
    const accessUrl = `${process.env.APP_URL}/guest/${uniqueId}`;

    // Créer la propriété
    const property = new Property({
      owner: req.user!._id,
      name,
      description,
      type,
      address,
      amenities,
      checkIn,
      aiConfig,
      accessUrl,
    });

    // Générer le QR code
    const qrCodeDataUrl = await QRCode.toDataURL(accessUrl);
    property.qrCode = qrCodeDataUrl;

    await property.save();

    // Ajouter la propriété à l'utilisateur
    await User.findByIdAndUpdate(req.user!._id, {
      $push: { properties: property._id },
    });

    res.status(201).json({
      message: 'Property created successfully',
      property,
    });
  } catch (error: any) {
    console.error('Create property error:', error);
    res.status(500).json({ error: 'Failed to create property' });
  }
};

export const getProperties = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const properties = await Property.find({ owner: req.user!._id }).sort({
      createdAt: -1,
    });

    res.json({ properties });
  } catch (error: any) {
    console.error('Get properties error:', error);
    res.status(500).json({ error: 'Failed to get properties' });
  }
};

export const getPropertyById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const property = await Property.findOne({
      _id: id,
      owner: req.user!._id,
    });

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    res.json({ property });
  } catch (error: any) {
    console.error('Get property error:', error);
    res.status(500).json({ error: 'Failed to get property' });
  }
};

export const getPropertyByAccessUrl = async (req: any, res: Response): Promise<void> => {
  try {
    const { uniqueId } = req.params;
    const accessUrl = `${process.env.APP_URL}/guest/${uniqueId}`;

    const property = await Property.findOne({ accessUrl, isActive: true })
      .select('-owner')
      .lean();

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    res.json({ property });
  } catch (error: any) {
    console.error('Get property by URL error:', error);
    res.status(500).json({ error: 'Failed to get property' });
  }
};

export const updateProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const property = await Property.findOneAndUpdate(
      { _id: id, owner: req.user!._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    res.json({
      message: 'Property updated successfully',
      property,
    });
  } catch (error: any) {
    console.error('Update property error:', error);
    res.status(500).json({ error: 'Failed to update property' });
  }
};

export const deleteProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const property = await Property.findOneAndDelete({
      _id: id,
      owner: req.user!._id,
    });

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    // Retirer la propriété de l'utilisateur
    await User.findByIdAndUpdate(req.user!._id, {
      $pull: { properties: property._id },
    });

    res.json({ message: 'Property deleted successfully' });
  } catch (error: any) {
    console.error('Delete property error:', error);
    res.status(500).json({ error: 'Failed to delete property' });
  }
};

export const regenerateQRCode = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const property = await Property.findOne({
      _id: id,
      owner: req.user!._id,
    });

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    // Régénérer le QR code
    const qrCodeDataUrl = await QRCode.toDataURL(property.accessUrl);
    property.qrCode = qrCodeDataUrl;
    await property.save();

    res.json({
      message: 'QR code regenerated successfully',
      qrCode: qrCodeDataUrl,
    });
  } catch (error: any) {
    console.error('Regenerate QR code error:', error);
    res.status(500).json({ error: 'Failed to regenerate QR code' });
  }
};

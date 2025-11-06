import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { Service, ServiceBooking } from '../models/Service.model';
import Property from '../models/Property.model';
import { io } from '../server';

export const createService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      propertyId,
      name,
      description,
      category,
      price,
      currency,
      duration,
      availability,
      bookingRequired,
    } = req.body;

    // Vérifier que la propriété appartient à l'utilisateur
    const property = await Property.findOne({
      _id: propertyId,
      owner: req.user!._id,
    });

    if (!property) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }

    const service = new Service({
      property: propertyId,
      name,
      description,
      category,
      price,
      currency,
      duration,
      availability,
      bookingRequired,
    });

    await service.save();

    res.status(201).json({
      message: 'Service created successfully',
      service,
    });
  } catch (error: any) {
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
};

export const getServicesByProperty = async (req: Request, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;

    const services = await Service.find({
      property: propertyId,
      isActive: true,
    }).sort({ createdAt: -1 });

    res.json({ services });
  } catch (error: any) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Failed to get services' });
  }
};

export const updateService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id).populate('property');

    if (!service) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }

    const property: any = service.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    Object.assign(service, req.body);
    await service.save();

    res.json({
      message: 'Service updated successfully',
      service,
    });
  } catch (error: any) {
    console.error('Update service error:', error);
    res.status(500).json({ error: 'Failed to update service' });
  }
};

export const deleteService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id).populate('property');

    if (!service) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }

    const property: any = service.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    await service.deleteOne();

    res.json({ message: 'Service deleted successfully' });
  } catch (error: any) {
    console.error('Delete service error:', error);
    res.status(500).json({ error: 'Failed to delete service' });
  }
};

export const bookService = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      serviceId,
      propertyId,
      guestName,
      guestContact,
      sessionId,
      date,
      time,
      quantity,
      notes,
    } = req.body;

    const service = await Service.findById(serviceId);

    if (!service) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }

    const totalPrice = service.price * quantity;

    const booking = new ServiceBooking({
      service: serviceId,
      property: propertyId,
      guestName,
      guestContact,
      sessionId,
      date,
      time,
      quantity,
      totalPrice,
      notes,
    });

    await booking.save();

    // Notifier l'hôte via WebSocket
    io.to(`property-${propertyId}`).emit('new-booking', {
      booking,
      service,
    });

    res.status(201).json({
      message: 'Service booked successfully',
      booking,
    });
  } catch (error: any) {
    console.error('Book service error:', error);
    res.status(500).json({ error: 'Failed to book service' });
  }
};

export const getBookingsByProperty = async (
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

    const bookings = await ServiceBooking.find({ property: propertyId })
      .populate('service')
      .sort({ createdAt: -1 });

    res.json({ bookings });
  } catch (error: any) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
};

export const updateBookingStatus = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await ServiceBooking.findById(id).populate('property');

    if (!booking) {
      res.status(404).json({ error: 'Booking not found' });
      return;
    }

    const property: any = booking.property;
    if (property.owner.toString() !== req.user!._id.toString()) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    booking.status = status;
    await booking.save();

    res.json({
      message: 'Booking status updated successfully',
      booking,
    });
  } catch (error: any) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
};

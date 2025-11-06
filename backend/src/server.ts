import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { connectDatabase } from './config/database';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/auth.routes';
import propertyRoutes from './routes/property.routes';
import knowledgeRoutes from './routes/knowledge.routes';
import chatRoutes from './routes/chat.routes';
import serviceRoutes from './routes/service.routes';
import analyticsRoutes from './routes/analytics.routes';
import issueRoutes from './routes/issue.routes';

// Load environment variables
dotenv.config();

const app: Express = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    message: 'Oulia API is running',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/issues', issueRoutes);

// WebSocket for real-time features
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('join-property', (propertyId: string) => {
    socket.join(`property-${propertyId}`);
    console.log(`Socket ${socket.id} joined property ${propertyId}`);
  });

  socket.on('new-message', (data) => {
    io.to(`property-${data.propertyId}`).emit('message', data);
  });

  socket.on('issue-reported', (data) => {
    io.to(`property-${data.propertyId}`).emit('issue', data);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Database connection and server start
const startServer = async () => {
  try {
    await connectDatabase();

    httpServer.listen(PORT, () => {
      console.log(`
╔═══════════════════════════════════════════════════╗
║                                                   ║
║   🏠 OULIA API Server                            ║
║                                                   ║
║   Status: Running                                 ║
║   Port: ${PORT}                                   ║
║   Environment: ${process.env.NODE_ENV || 'development'}            ║
║   URL: http://localhost:${PORT}                   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export { io };

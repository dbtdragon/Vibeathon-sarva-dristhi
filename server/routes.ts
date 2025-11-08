import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { storage } from "./storage";
import { createSimpleAuthRouter } from "./simpleAuth";
import { explainText } from "./aiExplain";
import { explainImage } from "./aiImageExplain";

const PgSession = connectPgSimple(session);

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware - must come before auth routes
  const sessionStore = new PgSession({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
  });

  app.use(
    session({
      store: sessionStore,
      secret: process.env.SESSION_SECRET || "your-secret-key-here",
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      },
    })
  );

  // Simple auth routes
  app.use('/api/auth', createSimpleAuthRouter(storage));

  // AI text explanation endpoint
  app.post('/api/explain', async (req, res) => {
    try {
      const { text, context } = req.body;
      
      if (!text || typeof text !== 'string') {
        return res.status(400).json({ error: 'Text is required' });
      }

      const explanation = await explainText(text, context);
      res.json({ explanation });
    } catch (error) {
      console.error('Error in /api/explain:', error);
      res.status(500).json({ error: 'Failed to generate explanation' });
    }
  });

  // AI image explanation endpoint
  app.post('/api/explain-image', async (req, res) => {
    try {
      const { image } = req.body;
      
      if (!image || typeof image !== 'string') {
        return res.status(400).json({ error: 'Base64 image is required' });
      }

      const explanation = await explainImage(image);
      res.json({ explanation });
    } catch (error) {
      console.error('Error in /api/explain-image:', error);
      res.status(500).json({ error: 'Failed to generate image description' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

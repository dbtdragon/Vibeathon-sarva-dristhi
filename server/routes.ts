// server/routes.ts - referenced from javascript_log_in_with_replit blueprint
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertSellerApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware - must be setup first
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Seller application routes
  app.post('/api/seller-applications', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertSellerApplicationSchema.parse(req.body);
      const application = await storage.createSellerApplication(validatedData);
      res.status(201).json(application);
    } catch (error: any) {
      console.error("Error creating seller application:", error);
      if (error.name === 'ZodError') {
        res.status(400).json({ message: "Invalid application data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to submit application" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

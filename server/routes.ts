import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createSimpleAuthRouter } from "./simpleAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Simple auth routes
  app.use('/api/auth', createSimpleAuthRouter(storage));

  // Future routes will go here

  const httpServer = createServer(app);
  return httpServer;
}

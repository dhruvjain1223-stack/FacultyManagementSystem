// Referenced from javascript_log_in_with_replit integration
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, requireRole } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Logout endpoint (redirect to unified logout)
  app.post('/api/auth/logout', (req, res) => {
    res.json({ redirect: "/api/logout" });
  });

  // Test protected routes with role requirements
  app.get("/api/admin", isAuthenticated, requireRole("admin"), async (req: any, res) => {
    res.json({ message: "Admin-only route", user: req.userData });
  });

  app.get("/api/faculty", isAuthenticated, requireRole("faculty", "departmentHead", "admin"), async (req: any, res) => {
    res.json({ message: "Faculty route", user: req.userData });
  });

  app.get("/api/department-head", isAuthenticated, requireRole("departmentHead", "admin"), async (req: any, res) => {
    res.json({ message: "Department head route", user: req.userData });
  });

  const httpServer = createServer(app);

  return httpServer;
}

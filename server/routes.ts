// Referenced from javascript_log_in_with_replit integration
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, requireRole } from "./replitAuth";
import { 
  insertDepartmentSchema, 
  insertFacultySchema, 
  insertCourseSchema, 
  insertDocumentSchema, 
  insertNotificationSchema, 
  insertLeaveRequestSchema 
} from "@shared/schema";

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

  app.get("/api/department-head", isAuthenticated, requireRole("departmentHead", "admin"), async (req: any, res) => {
    res.json({ message: "Department head route", user: req.userData });
  });

  // Department routes
  app.get('/api/departments', isAuthenticated, async (req, res) => {
    try {
      const departments = await storage.getAllDepartments();
      res.json(departments);
    } catch (error) {
      console.error("Error fetching departments:", error);
      res.status(500).json({ message: "Failed to fetch departments" });
    }
  });

  app.get('/api/departments/:id', isAuthenticated, async (req, res) => {
    try {
      const department = await storage.getDepartment(req.params.id);
      if (!department) {
        return res.status(404).json({ message: "Department not found" });
      }
      res.json(department);
    } catch (error) {
      console.error("Error fetching department:", error);
      res.status(500).json({ message: "Failed to fetch department" });
    }
  });

  app.post('/api/departments', isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const validatedData = insertDepartmentSchema.parse(req.body);
      const department = await storage.createDepartment(validatedData);
      res.status(201).json(department);
    } catch (error) {
      console.error("Error creating department:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid input data", errors: error });
      }
      res.status(500).json({ message: "Failed to create department" });
    }
  });

  app.patch('/api/departments/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const department = await storage.updateDepartment(req.params.id, req.body);
      if (!department) {
        return res.status(404).json({ message: "Department not found" });
      }
      res.json(department);
    } catch (error) {
      console.error("Error updating department:", error);
      res.status(500).json({ message: "Failed to update department" });
    }
  });

  app.delete('/api/departments/:id', isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const success = await storage.deleteDepartment(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Department not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting department:", error);
      res.status(500).json({ message: "Failed to delete department" });
    }
  });

  // Faculty routes (specific routes before parameter routes)
  app.get('/api/faculty', isAuthenticated, requireRole("admin", "departmentHead", "faculty"), async (req: any, res) => {
    try {
      const userRole = req.userData.role;
      
      if (userRole === 'admin') {
        // Admins can see all faculty
        const facultyList = await storage.getAllFaculty();
        res.json(facultyList);
      } else if (userRole === 'departmentHead') {
        // Department heads can only see faculty in their department
        const currentUserFaculty = await storage.getFacultyByUserId(req.user.claims.sub);
        if (!currentUserFaculty) {
          return res.status(404).json({ message: "Faculty profile not found for user" });
        }
        const facultyList = await storage.getFacultyByDepartment(currentUserFaculty.departmentId);
        res.json(facultyList);
      } else {
        // Regular faculty can only see their own profile
        const faculty = await storage.getFacultyByUserId(req.user.claims.sub);
        if (!faculty) {
          return res.status(404).json({ message: "Faculty profile not found" });
        }
        res.json([faculty]);
      }
    } catch (error) {
      console.error("Error fetching faculty:", error);
      res.status(500).json({ message: "Failed to fetch faculty" });
    }
  });

  app.get('/api/faculty/user/:userId', isAuthenticated, async (req, res) => {
    try {
      const faculty = await storage.getFacultyByUserId(req.params.userId);
      if (!faculty) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      res.json(faculty);
    } catch (error) {
      console.error("Error fetching faculty by user:", error);
      res.status(500).json({ message: "Failed to fetch faculty" });
    }
  });

  app.get('/api/faculty/department/:departmentId', isAuthenticated, async (req, res) => {
    try {
      const faculty = await storage.getFacultyByDepartment(req.params.departmentId);
      res.json(faculty);
    } catch (error) {
      console.error("Error fetching faculty by department:", error);
      res.status(500).json({ message: "Failed to fetch faculty" });
    }
  });

  app.get('/api/faculty/:id', isAuthenticated, async (req, res) => {
    try {
      const faculty = await storage.getFacultyWithDetails(req.params.id);
      if (!faculty) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      res.json(faculty);
    } catch (error) {
      console.error("Error fetching faculty:", error);
      res.status(500).json({ message: "Failed to fetch faculty" });
    }
  });

  app.post('/api/faculty', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const validatedData = insertFacultySchema.parse(req.body);
      const faculty = await storage.createFaculty(validatedData);
      res.status(201).json(faculty);
    } catch (error) {
      console.error("Error creating faculty:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid input data", errors: error });
      }
      res.status(500).json({ message: "Failed to create faculty" });
    }
  });

  app.patch('/api/faculty/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req: any, res) => {
    try {
      const userRole = req.userData.role;
      
      // For department heads, ensure they can only modify faculty in their department
      if (userRole === 'departmentHead') {
        const currentUserFaculty = await storage.getFacultyByUserId(req.user.claims.sub);
        if (!currentUserFaculty) {
          return res.status(404).json({ message: "Faculty profile not found for user" });
        }
        
        const targetFaculty = await storage.getFaculty(req.params.id);
        if (!targetFaculty) {
          return res.status(404).json({ message: "Faculty not found" });
        }
        
        if (targetFaculty.departmentId !== currentUserFaculty.departmentId) {
          return res.status(403).json({ message: "Cannot modify faculty outside your department" });
        }
      }
      
      const faculty = await storage.updateFaculty(req.params.id, req.body);
      if (!faculty) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      res.json(faculty);
    } catch (error) {
      console.error("Error updating faculty:", error);
      res.status(500).json({ message: "Failed to update faculty" });
    }
  });

  app.delete('/api/faculty/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req: any, res) => {
    try {
      const userRole = req.userData.role;
      
      // For department heads, ensure they can only delete faculty in their department
      if (userRole === 'departmentHead') {
        const currentUserFaculty = await storage.getFacultyByUserId(req.user.claims.sub);
        if (!currentUserFaculty) {
          return res.status(404).json({ message: "Faculty profile not found for user" });
        }
        
        const targetFaculty = await storage.getFaculty(req.params.id);
        if (!targetFaculty) {
          return res.status(404).json({ message: "Faculty not found" });
        }
        
        if (targetFaculty.departmentId !== currentUserFaculty.departmentId) {
          return res.status(403).json({ message: "Cannot delete faculty outside your department" });
        }
      }
      
      const success = await storage.deleteFaculty(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting faculty:", error);
      res.status(500).json({ message: "Failed to delete faculty" });
    }
  });

  // Course routes (specific routes before parameter routes)
  app.get('/api/courses', isAuthenticated, async (req, res) => {
    try {
      const courses = await storage.getAllCourses();
      res.json(courses);
    } catch (error) {
      console.error("Error fetching courses:", error);
      res.status(500).json({ message: "Failed to fetch courses" });
    }
  });

  app.get('/api/courses/instructor/:instructorId', isAuthenticated, async (req, res) => {
    try {
      const courses = await storage.getCoursesByInstructor(req.params.instructorId);
      res.json(courses);
    } catch (error) {
      console.error("Error fetching courses by instructor:", error);
      res.status(500).json({ message: "Failed to fetch courses" });
    }
  });

  app.get('/api/courses/department/:departmentId', isAuthenticated, async (req, res) => {
    try {
      const courses = await storage.getCoursesByDepartment(req.params.departmentId);
      res.json(courses);
    } catch (error) {
      console.error("Error fetching courses by department:", error);
      res.status(500).json({ message: "Failed to fetch courses" });
    }
  });

  app.get('/api/courses/:id', isAuthenticated, async (req, res) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      console.error("Error fetching course:", error);
      res.status(500).json({ message: "Failed to fetch course" });
    }
  });

  app.post('/api/courses', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const validatedData = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(validatedData);
      res.status(201).json(course);
    } catch (error) {
      console.error("Error creating course:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid input data", errors: error });
      }
      res.status(500).json({ message: "Failed to create course" });
    }
  });

  app.patch('/api/courses/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const course = await storage.updateCourse(req.params.id, req.body);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      console.error("Error updating course:", error);
      res.status(500).json({ message: "Failed to update course" });
    }
  });

  app.delete('/api/courses/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const success = await storage.deleteCourse(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting course:", error);
      res.status(500).json({ message: "Failed to delete course" });
    }
  });

  // Document routes (specific routes before parameter routes)
  app.get('/api/documents', isAuthenticated, async (req, res) => {
    try {
      const documents = await storage.getAllDocuments();
      res.json(documents);
    } catch (error) {
      console.error("Error fetching documents:", error);
      res.status(500).json({ message: "Failed to fetch documents" });
    }
  });

  app.get('/api/documents/faculty/:facultyId', isAuthenticated, async (req, res) => {
    try {
      const documents = await storage.getDocumentsByFaculty(req.params.facultyId);
      res.json(documents);
    } catch (error) {
      console.error("Error fetching documents by faculty:", error);
      res.status(500).json({ message: "Failed to fetch documents" });
    }
  });

  app.get('/api/documents/:id', isAuthenticated, async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      res.json(document);
    } catch (error) {
      console.error("Error fetching document:", error);
      res.status(500).json({ message: "Failed to fetch document" });
    }
  });

  app.post('/api/documents', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(validatedData);
      res.status(201).json(document);
    } catch (error) {
      console.error("Error creating document:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid input data", errors: error });
      }
      res.status(500).json({ message: "Failed to create document" });
    }
  });

  app.patch('/api/documents/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const document = await storage.updateDocument(req.params.id, req.body);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      res.json(document);
    } catch (error) {
      console.error("Error updating document:", error);
      res.status(500).json({ message: "Failed to update document" });
    }
  });

  app.delete('/api/documents/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const success = await storage.deleteDocument(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Document not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting document:", error);
      res.status(500).json({ message: "Failed to delete document" });
    }
  });

  // Notification routes
  app.get('/api/notifications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userRole = req.userData.role;
      
      // Get user-specific notifications and role-based notifications
      const [userNotifications, roleNotifications] = await Promise.all([
        storage.getNotificationsByUser(userId),
        storage.getNotificationsByRole(userRole)
      ]);
      
      // Combine and deduplicate notifications
      const allNotifications = [...userNotifications, ...roleNotifications];
      const uniqueNotifications = allNotifications.filter((notification, index, self) =>
        index === self.findIndex(n => n.id === notification.id)
      );
      
      res.json(uniqueNotifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.post('/api/notifications', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const notification = await storage.createNotification(req.body);
      res.status(201).json(notification);
    } catch (error) {
      console.error("Error creating notification:", error);
      res.status(500).json({ message: "Failed to create notification" });
    }
  });

  app.patch('/api/notifications/:id/read', isAuthenticated, async (req, res) => {
    try {
      const success = await storage.markNotificationAsRead(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Notification not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking notification as read:", error);
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });

  // Leave request routes
  app.get('/api/leave-requests', isAuthenticated, async (req: any, res) => {
    try {
      const userRole = req.userData.role;
      
      if (userRole === 'admin' || userRole === 'departmentHead') {
        // Admins and department heads can see all leave requests
        const leaveRequests = await storage.getAllLeaveRequests();
        res.json(leaveRequests);
      } else {
        // Faculty can only see their own leave requests
        const faculty = await storage.getFacultyByUserId(req.user.claims.sub);
        if (!faculty) {
          return res.status(404).json({ message: "Faculty profile not found" });
        }
        const leaveRequests = await storage.getLeaveRequestsByFaculty(faculty.id);
        res.json(leaveRequests);
      }
    } catch (error) {
      console.error("Error fetching leave requests:", error);
      res.status(500).json({ message: "Failed to fetch leave requests" });
    }
  });

  app.get('/api/leave-requests/:id', isAuthenticated, async (req, res) => {
    try {
      const leaveRequest = await storage.getLeaveRequest(req.params.id);
      if (!leaveRequest) {
        return res.status(404).json({ message: "Leave request not found" });
      }
      res.json(leaveRequest);
    } catch (error) {
      console.error("Error fetching leave request:", error);
      res.status(500).json({ message: "Failed to fetch leave request" });
    }
  });

  app.post('/api/leave-requests', isAuthenticated, async (req: any, res) => {
    try {
      // Get the faculty profile for the current user
      const faculty = await storage.getFacultyByUserId(req.user.claims.sub);
      if (!faculty) {
        return res.status(404).json({ message: "Faculty profile not found" });
      }
      
      // Add faculty ID to the request body and validate
      const leaveRequestData = {
        ...req.body,
        facultyId: faculty.id
      };
      
      const validatedData = insertLeaveRequestSchema.parse(leaveRequestData);
      const leaveRequest = await storage.createLeaveRequest(validatedData);
      res.status(201).json(leaveRequest);
    } catch (error) {
      console.error("Error creating leave request:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid input data", errors: error });
      }
      res.status(500).json({ message: "Failed to create leave request" });
    }
  });

  app.patch('/api/leave-requests/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const leaveRequest = await storage.updateLeaveRequest(req.params.id, req.body);
      if (!leaveRequest) {
        return res.status(404).json({ message: "Leave request not found" });
      }
      res.json(leaveRequest);
    } catch (error) {
      console.error("Error updating leave request:", error);
      res.status(500).json({ message: "Failed to update leave request" });
    }
  });

  app.delete('/api/leave-requests/:id', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const success = await storage.deleteLeaveRequest(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Leave request not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting leave request:", error);
      res.status(500).json({ message: "Failed to delete leave request" });
    }
  });

  // Analytics routes
  app.get('/api/analytics/overview', isAuthenticated, requireRole("admin", "departmentHead"), async (req, res) => {
    try {
      const [facultyCount, courseCount, documentCount, pendingLeaveCount, departmentStats] = await Promise.all([
        storage.getFacultyCount(),
        storage.getCourseCount(),
        storage.getDocumentCount(),
        storage.getPendingLeaveCount(),
        storage.getDepartmentStats()
      ]);
      
      res.json({
        facultyCount,
        courseCount,
        documentCount,
        pendingLeaveCount,
        departmentStats
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

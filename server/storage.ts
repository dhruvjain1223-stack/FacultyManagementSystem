// Referenced from javascript_database integration
import { 
  users, 
  faculty, 
  departments, 
  courses, 
  documents, 
  notifications, 
  leaveRequests,
  type User, 
  type UpsertUser,
  type InsertUser,
  type Faculty,
  type InsertFaculty,
  type Department,
  type InsertDepartment,
  type Course,
  type InsertCourse,
  type Document,
  type InsertDocument,
  type Notification,
  type InsertNotification,
  type LeaveRequest,
  type InsertLeaveRequest
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql, count } from "drizzle-orm";

export interface IStorage {
  // User methods - Required for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Faculty methods
  getFaculty(id: string): Promise<Faculty | undefined>;
  getFacultyByUserId(userId: string): Promise<Faculty | undefined>;
  getAllFaculty(): Promise<Faculty[]>;
  getFacultyWithDetails(id: string): Promise<any>;
  createFaculty(faculty: InsertFaculty): Promise<Faculty>;
  updateFaculty(id: string, updates: Partial<InsertFaculty>): Promise<Faculty | undefined>;
  deleteFaculty(id: string): Promise<boolean>;
  getFacultyByDepartment(departmentId: string): Promise<Faculty[]>;

  // Department methods
  getDepartment(id: string): Promise<Department | undefined>;
  getAllDepartments(): Promise<Department[]>;
  createDepartment(department: InsertDepartment): Promise<Department>;
  updateDepartment(id: string, updates: Partial<InsertDepartment>): Promise<Department | undefined>;
  deleteDepartment(id: string): Promise<boolean>;

  // Course methods
  getCourse(id: string): Promise<Course | undefined>;
  getAllCourses(): Promise<Course[]>;
  getCoursesByInstructor(instructorId: string): Promise<Course[]>;
  getCoursesByDepartment(departmentId: string): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: string, updates: Partial<InsertCourse>): Promise<Course | undefined>;
  deleteCourse(id: string): Promise<boolean>;

  // Document methods
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByFaculty(facultyId: string): Promise<Document[]>;
  getAllDocuments(): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocument(id: string, updates: Partial<InsertDocument>): Promise<Document | undefined>;
  deleteDocument(id: string): Promise<boolean>;

  // Notification methods
  getNotification(id: string): Promise<Notification | undefined>;
  getNotificationsByUser(userId: string): Promise<Notification[]>;
  getNotificationsByRole(role: string): Promise<Notification[]>;
  getAllNotifications(): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  updateNotification(id: string, updates: Partial<InsertNotification>): Promise<Notification | undefined>;
  markNotificationAsRead(id: string): Promise<boolean>;

  // Leave request methods
  getLeaveRequest(id: string): Promise<LeaveRequest | undefined>;
  getLeaveRequestsByFaculty(facultyId: string): Promise<LeaveRequest[]>;
  getAllLeaveRequests(): Promise<LeaveRequest[]>;
  createLeaveRequest(leaveRequest: InsertLeaveRequest): Promise<LeaveRequest>;
  updateLeaveRequest(id: string, updates: Partial<InsertLeaveRequest>): Promise<LeaveRequest | undefined>;
  deleteLeaveRequest(id: string): Promise<boolean>;

  // Analytics methods
  getFacultyCount(): Promise<number>;
  getCourseCount(): Promise<number>;
  getDocumentCount(): Promise<number>;
  getPendingLeaveCount(): Promise<number>;
  getDepartmentStats(): Promise<any[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods - Required for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: sql`now()`,
        },
      })
      .returning();
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Faculty methods
  async getFaculty(id: string): Promise<Faculty | undefined> {
    const [facultyMember] = await db.select().from(faculty).where(eq(faculty.id, id));
    return facultyMember || undefined;
  }

  async getFacultyByUserId(userId: string): Promise<Faculty | undefined> {
    const [facultyMember] = await db.select().from(faculty).where(eq(faculty.userId, userId));
    return facultyMember || undefined;
  }

  async getAllFaculty(): Promise<Faculty[]> {
    return await db.select().from(faculty).orderBy(desc(faculty.createdAt));
  }

  async getFacultyWithDetails(id: string): Promise<any> {
    const [facultyWithDetails] = await db
      .select({
        faculty: faculty,
        user: users,
        department: departments
      })
      .from(faculty)
      .leftJoin(users, eq(faculty.userId, users.id))
      .leftJoin(departments, eq(faculty.departmentId, departments.id))
      .where(eq(faculty.id, id));
    return facultyWithDetails || undefined;
  }

  async createFaculty(insertFaculty: InsertFaculty): Promise<Faculty> {
    const [newFaculty] = await db
      .insert(faculty)
      .values(insertFaculty)
      .returning();
    return newFaculty;
  }

  async updateFaculty(id: string, updates: Partial<InsertFaculty>): Promise<Faculty | undefined> {
    const [facultyMember] = await db
      .update(faculty)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(faculty.id, id))
      .returning();
    return facultyMember || undefined;
  }

  async getFacultyByDepartment(departmentId: string): Promise<Faculty[]> {
    return await db.select().from(faculty).where(eq(faculty.departmentId, departmentId));
  }

  async deleteFaculty(id: string): Promise<boolean> {
    const [deleted] = await db.delete(faculty).where(eq(faculty.id, id)).returning();
    return !!deleted;
  }

  // Department methods
  async getDepartment(id: string): Promise<Department | undefined> {
    const [department] = await db.select().from(departments).where(eq(departments.id, id));
    return department || undefined;
  }

  async getAllDepartments(): Promise<Department[]> {
    return await db.select().from(departments).orderBy(departments.name);
  }

  async createDepartment(insertDepartment: InsertDepartment): Promise<Department> {
    const [department] = await db
      .insert(departments)
      .values(insertDepartment)
      .returning();
    return department;
  }

  async updateDepartment(id: string, updates: Partial<InsertDepartment>): Promise<Department | undefined> {
    const [department] = await db
      .update(departments)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(departments.id, id))
      .returning();
    return department || undefined;
  }

  async deleteDepartment(id: string): Promise<boolean> {
    const [deleted] = await db.delete(departments).where(eq(departments.id, id)).returning();
    return !!deleted;
  }

  // Course methods
  async getCourse(id: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course || undefined;
  }

  async getAllCourses(): Promise<Course[]> {
    return await db.select().from(courses).orderBy(desc(courses.createdAt));
  }

  async getCoursesByInstructor(instructorId: string): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.instructorId, instructorId));
  }

  async getCoursesByDepartment(departmentId: string): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.departmentId, departmentId));
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const [course] = await db
      .insert(courses)
      .values(insertCourse)
      .returning();
    return course;
  }

  async updateCourse(id: string, updates: Partial<InsertCourse>): Promise<Course | undefined> {
    const [course] = await db
      .update(courses)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(courses.id, id))
      .returning();
    return course || undefined;
  }

  async deleteCourse(id: string): Promise<boolean> {
    const [deleted] = await db.delete(courses).where(eq(courses.id, id)).returning();
    return !!deleted;
  }

  // Document methods
  async getDocument(id: string): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document || undefined;
  }

  async getDocumentsByFaculty(facultyId: string): Promise<Document[]> {
    return await db.select().from(documents).where(eq(documents.uploadedById, facultyId));
  }

  async getAllDocuments(): Promise<Document[]> {
    return await db.select().from(documents).orderBy(desc(documents.createdAt));
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const [document] = await db
      .insert(documents)
      .values(insertDocument)
      .returning();
    return document;
  }

  async updateDocument(id: string, updates: Partial<InsertDocument>): Promise<Document | undefined> {
    const [document] = await db
      .update(documents)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(documents.id, id))
      .returning();
    return document || undefined;
  }

  async deleteDocument(id: string): Promise<boolean> {
    const [deleted] = await db.delete(documents).where(eq(documents.id, id)).returning();
    return !!deleted;
  }

  // Notification methods
  async getNotification(id: string): Promise<Notification | undefined> {
    const [notification] = await db.select().from(notifications).where(eq(notifications.id, id));
    return notification || undefined;
  }

  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.recipientId, userId))
      .orderBy(desc(notifications.createdAt));
  }

  async getNotificationsByRole(role: string): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.recipientRole, role as any))
      .orderBy(desc(notifications.createdAt));
  }

  async getAllNotifications(): Promise<Notification[]> {
    return await db.select().from(notifications).orderBy(desc(notifications.createdAt));
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const [notification] = await db
      .insert(notifications)
      .values(insertNotification)
      .returning();
    return notification;
  }

  async updateNotification(id: string, updates: Partial<InsertNotification>): Promise<Notification | undefined> {
    const [notification] = await db
      .update(notifications)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(notifications.id, id))
      .returning();
    return notification || undefined;
  }

  async markNotificationAsRead(id: string): Promise<boolean> {
    const [notification] = await db
      .update(notifications)
      .set({ isRead: true, updatedAt: sql`now()` })
      .where(eq(notifications.id, id))
      .returning();
    return !!notification;
  }

  // Leave request methods
  async getLeaveRequest(id: string): Promise<LeaveRequest | undefined> {
    const [leaveRequest] = await db.select().from(leaveRequests).where(eq(leaveRequests.id, id));
    return leaveRequest || undefined;
  }

  async getLeaveRequestsByFaculty(facultyId: string): Promise<LeaveRequest[]> {
    return await db
      .select()
      .from(leaveRequests)
      .where(eq(leaveRequests.facultyId, facultyId))
      .orderBy(desc(leaveRequests.createdAt));
  }

  async getAllLeaveRequests(): Promise<LeaveRequest[]> {
    return await db.select().from(leaveRequests).orderBy(desc(leaveRequests.createdAt));
  }

  async createLeaveRequest(insertLeaveRequest: InsertLeaveRequest): Promise<LeaveRequest> {
    const [leaveRequest] = await db
      .insert(leaveRequests)
      .values(insertLeaveRequest)
      .returning();
    return leaveRequest;
  }

  async updateLeaveRequest(id: string, updates: Partial<InsertLeaveRequest>): Promise<LeaveRequest | undefined> {
    const [leaveRequest] = await db
      .update(leaveRequests)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(leaveRequests.id, id))
      .returning();
    return leaveRequest || undefined;
  }

  async deleteLeaveRequest(id: string): Promise<boolean> {
    const [deleted] = await db.delete(leaveRequests).where(eq(leaveRequests.id, id)).returning();
    return !!deleted;
  }

  // Analytics methods
  async getFacultyCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(faculty);
    return result.count;
  }

  async getCourseCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(courses);
    return result.count;
  }

  async getDocumentCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(documents);
    return result.count;
  }

  async getPendingLeaveCount(): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(leaveRequests)
      .where(eq(leaveRequests.status, "pending"));
    return result.count;
  }

  async getDepartmentStats(): Promise<any[]> {
    return await db
      .select({
        department: departments,
        facultyCount: count(faculty.id)
      })
      .from(departments)
      .leftJoin(faculty, eq(departments.id, faculty.departmentId))
      .groupBy(departments.id);
  }
}

export const storage = new DatabaseStorage();

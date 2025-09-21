import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, pgEnum, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums for consistent data types
export const userRoleEnum = pgEnum("user_role", ["admin", "faculty", "departmentHead"]);
export const facultyStatusEnum = pgEnum("faculty_status", ["active", "on-leave", "inactive"]);
export const courseStatusEnum = pgEnum("course_status", ["active", "upcoming", "completed"]);
export const documentCategoryEnum = pgEnum("document_category", ["resume", "research", "certificate", "course-material", "other"]);
export const documentStatusEnum = pgEnum("document_status", ["pending", "approved", "rejected"]);
export const notificationTypeEnum = pgEnum("notification_type", ["info", "success", "warning", "error"]);
export const notificationPriorityEnum = pgEnum("notification_priority", ["low", "medium", "high"]);
export const leaveStatusEnum = pgEnum("leave_status", ["pending", "approved", "rejected"]);

// Session storage table - Required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table for authentication and role management - Compatible with Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: userRoleEnum("role").notNull().default("faculty"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Departments table
export const departments = pgTable("departments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  code: text("code").notNull().unique(),
  description: text("description"),
  headId: varchar("head_id"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Faculty table for detailed faculty information
export const faculty = pgTable("faculty", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone"),
  departmentId: varchar("department_id").notNull().references(() => departments.id),
  position: text("position").notNull(),
  specialization: text("specialization").array(),
  officeLocation: text("office_location"),
  bio: text("bio"),
  imageUrl: text("image_url"),
  status: facultyStatusEnum("status").notNull().default("active"),
  hireDate: timestamp("hire_date"),
  publicationsCount: integer("publications_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Courses table
export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  courseCode: text("course_code").notNull().unique(),
  courseName: text("course_name").notNull(),
  description: text("description"),
  credits: integer("credits").notNull(),
  departmentId: varchar("department_id").notNull().references(() => departments.id),
  instructorId: varchar("instructor_id").references(() => faculty.id),
  semester: text("semester").notNull(),
  academicYear: text("academic_year").notNull(),
  maxCapacity: integer("max_capacity").notNull(),
  enrolledStudents: integer("enrolled_students").notNull().default(0),
  schedule: text("schedule"), // JSON string for schedule data
  room: text("room"),
  status: courseStatusEnum("status").notNull().default("upcoming"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Documents table
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(),
  fileSize: text("file_size").notNull(),
  filePath: text("file_path").notNull(),
  uploadedById: varchar("uploaded_by_id").notNull().references(() => faculty.id),
  category: documentCategoryEnum("category").notNull(),
  status: documentStatusEnum("status").notNull().default("pending"),
  description: text("description"),
  reviewedById: varchar("reviewed_by_id").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  reviewNotes: text("review_notes"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: notificationTypeEnum("type").notNull(),
  priority: notificationPriorityEnum("priority").notNull().default("medium"),
  recipientId: varchar("recipient_id").references(() => users.id),
  recipientRole: userRoleEnum("recipient_role"), // For role-based notifications
  isRead: boolean("is_read").notNull().default(false),
  actionUrl: text("action_url"),
  actionLabel: text("action_label"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Leave requests table
export const leaveRequests = pgTable("leave_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  facultyId: varchar("faculty_id").notNull().references(() => faculty.id),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  reason: text("reason").notNull(),
  type: text("type").notNull(), // sick, vacation, personal, etc.
  status: leaveStatusEnum("status").notNull().default("pending"),
  approvedById: varchar("approved_by_id").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  rejectionReason: text("rejection_reason"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`)
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  faculty: one(faculty, {
    fields: [users.id],
    references: [faculty.userId],
  }),
  notifications: many(notifications),
  reviewedDocuments: many(documents, { relationName: "reviewer" }),
  approvedLeaves: many(leaveRequests, { relationName: "approver" })
}));

export const departmentsRelations = relations(departments, ({ one, many }) => ({
  head: one(faculty, {
    fields: [departments.headId],
    references: [faculty.id],
  }),
  faculty: many(faculty),
  courses: many(courses)
}));

export const facultyRelations = relations(faculty, ({ one, many }) => ({
  user: one(users, {
    fields: [faculty.userId],
    references: [users.id],
  }),
  department: one(departments, {
    fields: [faculty.departmentId],
    references: [departments.id],
  }),
  courses: many(courses),
  documents: many(documents),
  leaveRequests: many(leaveRequests),
  headedDepartment: one(departments, {
    fields: [faculty.id],
    references: [departments.headId],
  })
}));

export const coursesRelations = relations(courses, ({ one }) => ({
  department: one(departments, {
    fields: [courses.departmentId],
    references: [departments.id],
  }),
  instructor: one(faculty, {
    fields: [courses.instructorId],
    references: [faculty.id],
  })
}));

export const documentsRelations = relations(documents, ({ one }) => ({
  uploadedBy: one(faculty, {
    fields: [documents.uploadedById],
    references: [faculty.id],
  }),
  reviewedBy: one(users, {
    fields: [documents.reviewedById],
    references: [users.id],
    relationName: "reviewer"
  })
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  recipient: one(users, {
    fields: [notifications.recipientId],
    references: [users.id],
  })
}));

export const leaveRequestsRelations = relations(leaveRequests, ({ one }) => ({
  faculty: one(faculty, {
    fields: [leaveRequests.facultyId],
    references: [faculty.id],
  }),
  approvedBy: one(users, {
    fields: [leaveRequests.approvedById],
    references: [users.id],
    relationName: "approver"
  })
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertFacultySchema = createInsertSchema(faculty).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertLeaveRequestSchema = createInsertSchema(leaveRequests).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

// Export types
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert; // Required for Replit Auth
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Department = typeof departments.$inferSelect;
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;

export type Faculty = typeof faculty.$inferSelect;
export type InsertFaculty = z.infer<typeof insertFacultySchema>;

export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;

export type Document = typeof documents.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;

export type LeaveRequest = typeof leaveRequests.$inferSelect;
export type InsertLeaveRequest = z.infer<typeof insertLeaveRequestSchema>;

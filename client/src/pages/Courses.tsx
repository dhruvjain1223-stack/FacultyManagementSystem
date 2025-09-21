import { useState } from "react";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Filter, BookOpen, Calendar } from "lucide-react";
import facultyImage from '@assets/generated_images/Faculty_profile_placeholder_7a157a40.png';

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [semesterFilter, setSemesterFilter] = useState("all");

  // todo: remove mock functionality
  const courses = [
    {
      id: "cs301",
      courseCode: "CS-301",
      courseName: "Advanced Machine Learning",
      instructor: {
        name: "Dr. Sarah Johnson",
        imageUrl: facultyImage
      },
      schedule: {
        days: ["Mon", "Wed", "Fri"],
        time: "10:00 AM - 11:30 AM",
        room: "Tech Hall 205"
      },
      semester: "Fall 2024",
      credits: 3,
      enrolledStudents: 28,
      maxCapacity: 30,
      status: "active" as const
    },
    {
      id: "math205",
      courseCode: "MATH-205",
      courseName: "Statistical Analysis",
      instructor: {
        name: "Prof. Michael Chen"
      },
      schedule: {
        days: ["Tue", "Thu"],
        time: "2:00 PM - 3:30 PM",
        room: "Science Building 301"
      },
      semester: "Fall 2024",
      credits: 4,
      enrolledStudents: 25,
      maxCapacity: 35,
      status: "upcoming" as const
    },
    {
      id: "bio101",
      courseCode: "BIO-101",
      courseName: "Introduction to Biology",
      instructor: {
        name: "Dr. Emily Rodriguez"
      },
      schedule: {
        days: ["Mon", "Wed", "Fri"],
        time: "9:00 AM - 10:00 AM",
        room: "Life Sciences 102"
      },
      semester: "Fall 2024",
      credits: 3,
      enrolledStudents: 45,
      maxCapacity: 50,
      status: "active" as const
    },
    {
      id: "phys301",
      courseCode: "PHYS-301",
      courseName: "Quantum Mechanics",
      instructor: {
        name: "Dr. James Wilson"
      },
      schedule: {
        days: ["Tue", "Thu"],
        time: "11:00 AM - 12:30 PM",
        room: "Physics Lab 201"
      },
      semester: "Spring 2024",
      credits: 4,
      enrolledStudents: 18,
      maxCapacity: 25,
      status: "completed" as const
    },
    {
      id: "chem202",
      courseCode: "CHEM-202",
      courseName: "Organic Chemistry II",
      instructor: {
        name: "Dr. Maria Garcia"
      },
      schedule: {
        days: ["Mon", "Wed", "Fri"],
        time: "1:00 PM - 2:30 PM",
        room: "Chemistry Lab 105"
      },
      semester: "Fall 2024",
      credits: 4,
      enrolledStudents: 32,
      maxCapacity: 40,
      status: "active" as const
    },
    {
      id: "cs201",
      courseCode: "CS-201",
      courseName: "Web Development Fundamentals",
      instructor: {
        name: "Dr. David Kim"
      },
      schedule: {
        days: ["Tue", "Thu"],
        time: "3:00 PM - 4:30 PM",
        room: "Computer Lab 301"
      },
      semester: "Spring 2025",
      credits: 3,
      enrolledStudents: 0,
      maxCapacity: 35,
      status: "upcoming" as const
    }
  ];

  const handleManageCourse = (id: string) => {
    console.log('Manage course:', id);
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || course.status === statusFilter;
    const matchesSemester = semesterFilter === "all" || course.semester === semesterFilter;
    return matchesSearch && matchesStatus && matchesSemester;
  });

  const statusCounts = {
    all: courses.length,
    active: courses.filter(c => c.status === "active").length,
    upcoming: courses.filter(c => c.status === "upcoming").length,
    completed: courses.filter(c => c.status === "completed").length
  };

  const semesters = ["all", ...Array.from(new Set(courses.map(c => c.semester)))];

  const totalEnrollment = courses.reduce((sum, course) => sum + course.enrolledStudents, 0);
  const totalCapacity = courses.reduce((sum, course) => sum + course.maxCapacity, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" data-testid="text-courses-title">
            Course Management
          </h1>
          <p className="text-muted-foreground">
            Manage course offerings, assignments, and schedules.
          </p>
        </div>
        <Button 
          onClick={() => console.log('Create course clicked')}
          data-testid="button-create-course"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Course
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold" data-testid="text-total-courses">
                  {statusCounts.all}
                </p>
                <p className="text-sm text-muted-foreground">Total Courses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-chart-2 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{statusCounts.active}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-chart-2">{statusCounts.active}</p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-chart-3" />
              <div>
                <p className="text-2xl font-bold text-chart-3">{statusCounts.upcoming}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{Math.round((totalEnrollment/totalCapacity)*100)}%</span>
              </div>
              <div>
                <p className="text-2xl font-bold">{totalEnrollment}</p>
                <p className="text-sm text-muted-foreground">Total Enrollment</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by course name, code, or instructor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-courses"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <div className="flex gap-2">
              <span className="text-sm font-medium text-muted-foreground self-center">Status:</span>
              {Object.entries(statusCounts).map(([status, count]) => (
                <Badge
                  key={status}
                  variant={statusFilter === status ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setStatusFilter(status)}
                  data-testid={`filter-status-${status}`}
                >
                  {status === "all" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)} ({count})
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <span className="text-sm font-medium text-muted-foreground self-center">Semester:</span>
              {semesters.map((semester) => (
                <Badge
                  key={semester}
                  variant={semesterFilter === semester ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setSemesterFilter(semester)}
                  data-testid={`filter-semester-${semester.replace(' ', '-')}`}
                >
                  {semester === "all" ? "All" : semester}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            {...course}
            onManageCourse={handleManageCourse}
          />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card className="py-12">
          <CardContent className="text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No courses found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filters to find courses.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
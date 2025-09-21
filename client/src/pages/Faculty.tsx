import { useState } from "react";
import { FacultyCard } from "@/components/FacultyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Filter, Users } from "lucide-react";
import facultyImage from '@assets/generated_images/Faculty_profile_placeholder_7a157a40.png';

export default function Faculty() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // todo: remove mock functionality
  const facultyMembers = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@university.edu",
      phone: "+1 (555) 123-4567",
      department: "Computer Science",
      position: "Associate Professor",
      specialization: ["Machine Learning", "Data Science", "AI Ethics"],
      coursesCount: 4,
      publicationsCount: 23,
      imageUrl: facultyImage,
      status: "active" as const
    },
    {
      id: "2",
      name: "Prof. Michael Chen",
      email: "michael.chen@university.edu",
      phone: "+1 (555) 234-5678",
      department: "Mathematics",
      position: "Professor",
      specialization: ["Applied Mathematics", "Statistics", "Probability Theory", "Linear Algebra"],
      coursesCount: 3,
      publicationsCount: 45,
      status: "on-leave" as const
    },
    {
      id: "3",
      name: "Dr. Emily Rodriguez",
      email: "emily.rodriguez@university.edu",
      phone: "+1 (555) 345-6789",
      department: "Biology",
      position: "Assistant Professor",
      specialization: ["Molecular Biology", "Genetics"],
      coursesCount: 5,
      publicationsCount: 18,
      status: "active" as const
    },
    {
      id: "4",
      name: "Dr. James Wilson",
      email: "james.wilson@university.edu",
      phone: "+1 (555) 456-7890",
      department: "Physics",
      position: "Professor",
      specialization: ["Quantum Physics", "Theoretical Physics"],
      coursesCount: 2,
      publicationsCount: 67,
      status: "inactive" as const
    },
    {
      id: "5",
      name: "Dr. Maria Garcia",
      email: "maria.garcia@university.edu",
      phone: "+1 (555) 567-8901",
      department: "Chemistry",
      position: "Associate Professor",
      specialization: ["Organic Chemistry", "Biochemistry"],
      coursesCount: 4,
      publicationsCount: 31,
      status: "active" as const
    },
    {
      id: "6",
      name: "Dr. David Kim",
      email: "david.kim@university.edu",
      phone: "+1 (555) 678-9012",
      department: "Computer Science",
      position: "Assistant Professor",
      specialization: ["Software Engineering", "Web Development"],
      coursesCount: 3,
      publicationsCount: 12,
      status: "active" as const
    }
  ];

  const handleViewProfile = (id: string) => {
    console.log('View profile for faculty:', id);
  };

  const filteredFaculty = facultyMembers.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || faculty.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: facultyMembers.length,
    active: facultyMembers.filter(f => f.status === "active").length,
    "on-leave": facultyMembers.filter(f => f.status === "on-leave").length,
    inactive: facultyMembers.filter(f => f.status === "inactive").length
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" data-testid="text-faculty-title">
            Faculty Management
          </h1>
          <p className="text-muted-foreground">
            Manage faculty members, view profiles, and track performance.
          </p>
        </div>
        <Button 
          onClick={() => console.log('Add faculty clicked')}
          data-testid="button-add-faculty"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Faculty
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold" data-testid="text-total-faculty">
                  {statusCounts.all}
                </p>
                <p className="text-sm text-muted-foreground">Total Faculty</p>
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
              <div className="h-8 w-8 bg-chart-3 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{statusCounts["on-leave"]}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-chart-3">{statusCounts["on-leave"]}</p>
                <p className="text-sm text-muted-foreground">On Leave</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-destructive rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{statusCounts.inactive}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive">{statusCounts.inactive}</p>
                <p className="text-sm text-muted-foreground">Inactive</p>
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
                placeholder="Search by name, department, or position..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-faculty"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {Object.entries(statusCounts).map(([status, count]) => (
              <Badge
                key={status}
                variant={statusFilter === status ? "default" : "secondary"}
                className="cursor-pointer hover-elevate"
                onClick={() => setStatusFilter(status)}
                data-testid={`filter-${status}`}
              >
                {status === "all" ? "All" : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')} ({count})
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Faculty Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFaculty.map((faculty) => (
          <FacultyCard
            key={faculty.id}
            {...faculty}
            onViewProfile={handleViewProfile}
          />
        ))}
      </div>

      {filteredFaculty.length === 0 && (
        <Card className="py-12">
          <CardContent className="text-center">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No faculty found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filters to find faculty members.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
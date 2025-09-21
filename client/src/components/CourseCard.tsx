import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Users, Calendar, MapPin } from "lucide-react";

interface CourseCardProps {
  id: string;
  courseCode: string;
  courseName: string;
  instructor: {
    name: string;
    imageUrl?: string;
  };
  schedule: {
    days: string[];
    time: string;
    room: string;
  };
  semester: string;
  credits: number;
  enrolledStudents: number;
  maxCapacity: number;
  status: "active" | "completed" | "upcoming";
  onManageCourse?: (id: string) => void;
}

export function CourseCard({
  id,
  courseCode,
  courseName,
  instructor,
  schedule,
  semester,
  credits,
  enrolledStudents,
  maxCapacity,
  status,
  onManageCourse
}: CourseCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-chart-2";
      case "completed": return "bg-muted";
      case "upcoming": return "bg-chart-3";
      default: return "bg-muted";
    }
  };

  const initials = instructor.name.split(' ').map(n => n[0]).join('').toUpperCase();
  const enrollmentPercentage = (enrolledStudents / maxCapacity) * 100;

  return (
    <Card className="hover-elevate" data-testid={`card-course-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs">
                {courseCode}
              </Badge>
              <Badge 
                variant="secondary" 
                className={`text-xs text-white ${getStatusColor(status)}`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            </div>
            <CardTitle className="text-base leading-tight" data-testid={`text-course-name-${id}`}>
              {courseName}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{semester}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{credits} Credits</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={instructor.imageUrl} alt={instructor.name} />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">{instructor.name}</p>
            <p className="text-xs text-muted-foreground">Instructor</p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{schedule.days.join(', ')}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{schedule.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{schedule.room}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Enrollment</span>
            </div>
            <span className="font-medium" data-testid={`text-enrollment-${id}`}>
              {enrolledStudents}/{maxCapacity}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all" 
              style={{ width: `${Math.min(enrollmentPercentage, 100)}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {enrollmentPercentage.toFixed(0)}% capacity
          </p>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => onManageCourse?.(id)}
          data-testid={`button-manage-course-${id}`}
        >
          Manage Course
        </Button>
      </CardContent>
    </Card>
  );
}
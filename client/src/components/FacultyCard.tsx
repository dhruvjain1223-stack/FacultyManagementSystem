import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, BookOpen, Award } from "lucide-react";

interface FacultyCardProps {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  specialization: string[];
  coursesCount: number;
  publicationsCount: number;
  imageUrl?: string;
  status: "active" | "on-leave" | "inactive";
  onViewProfile?: (id: string) => void;
}

export function FacultyCard({
  id,
  name,
  email,
  phone,
  department,
  position,
  specialization,
  coursesCount,
  publicationsCount,
  imageUrl,
  status,
  onViewProfile
}: FacultyCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-chart-2";
      case "on-leave": return "bg-chart-3";
      case "inactive": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <Card className="hover-elevate" data-testid={`card-faculty-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className="relative">
            <Avatar className="h-12 w-12">
              <AvatarImage src={imageUrl} alt={name} />
              <AvatarFallback className="text-sm font-medium">{initials}</AvatarFallback>
            </Avatar>
            <div className={`absolute -top-1 -right-1 h-4 w-4 rounded-full border-2 border-background ${getStatusColor(status)}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm truncate" data-testid={`text-faculty-name-${id}`}>
              {name}
            </h3>
            <p className="text-xs text-muted-foreground">{position}</p>
            <p className="text-xs text-muted-foreground">{department}</p>
          </div>
          <Badge variant="secondary" className="text-xs capitalize">
            {status.replace('-', ' ')}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-3 w-3" />
            <span className="truncate">{email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-3 w-3" />
            <span>{phone}</span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium">Specialization:</p>
          <div className="flex flex-wrap gap-1">
            {specialization.slice(0, 2).map((spec, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {spec}
              </Badge>
            ))}
            {specialization.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{specialization.length - 2} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex justify-between text-xs">
          <div className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            <span>{coursesCount} Courses</span>
          </div>
          <div className="flex items-center gap-1">
            <Award className="h-3 w-3" />
            <span>{publicationsCount} Publications</span>
          </div>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => onViewProfile?.(id)}
          data-testid={`button-view-profile-${id}`}
        >
          View Profile
        </Button>
      </CardContent>
    </Card>
  );
}
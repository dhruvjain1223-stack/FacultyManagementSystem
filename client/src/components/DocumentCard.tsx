import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FileText, Download, Eye, Trash2, Calendar } from "lucide-react";

interface DocumentCardProps {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  uploadedBy: {
    name: string;
    imageUrl?: string;
  };
  uploadDate: string;
  category: "resume" | "research" | "certificate" | "course-material" | "other";
  status: "pending" | "approved" | "rejected";
  description?: string;
  onView?: (id: string) => void;
  onDownload?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function DocumentCard({
  id,
  fileName,
  fileType,
  fileSize,
  uploadedBy,
  uploadDate,
  category,
  status,
  description,
  onView,
  onDownload,
  onDelete
}: DocumentCardProps) {
  const getFileIcon = () => {
    return <FileText className="h-8 w-8 text-primary" />;
  };

  const getCategoryColor = () => {
    switch (category) {
      case "resume": return "bg-chart-1";
      case "research": return "bg-chart-2";
      case "certificate": return "bg-chart-3";
      case "course-material": return "bg-chart-4";
      default: return "bg-muted";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "approved": return "bg-chart-2";
      case "rejected": return "bg-destructive";
      default: return "bg-chart-3";
    }
  };

  const initials = uploadedBy.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <Card className="hover-elevate" data-testid={`card-document-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            {getFileIcon()}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate" data-testid={`text-document-name-${id}`}>
                  {fileName}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {fileType.toUpperCase()} • {fileSize}
                </p>
              </div>
              
              <div className="flex flex-col gap-1">
                <Badge 
                  variant="secondary" 
                  className={`text-xs text-white ${getCategoryColor()}`}
                >
                  {category.replace('-', ' ')}
                </Badge>
                <Badge 
                  variant="secondary" 
                  className={`text-xs text-white ${getStatusColor()}`}
                >
                  {status}
                </Badge>
              </div>
            </div>
            
            {description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {description}
              </p>
            )}
            
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="h-6 w-6">
                <AvatarImage src={uploadedBy.imageUrl} alt={uploadedBy.name} />
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-xs font-medium">{uploadedBy.name}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{uploadDate}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {onView && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onView(id)}
                  data-testid={`button-view-document-${id}`}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
              )}
              
              {onDownload && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDownload(id)}
                  data-testid={`button-download-document-${id}`}
                >
                  <Download className="h-3 w-3 mr-1" />
                  Download
                </Button>
              )}
              
              {onDelete && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(id)}
                  data-testid={`button-delete-document-${id}`}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
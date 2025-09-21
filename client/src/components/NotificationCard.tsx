import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, AlertCircle, CheckCircle, Info, X } from "lucide-react";

interface NotificationCardProps {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  priority: "low" | "medium" | "high";
  timestamp: string;
  isRead: boolean;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
  onMarkAsRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

export function NotificationCard({
  id,
  title,
  message,
  type,
  priority,
  timestamp,
  isRead,
  actionButton,
  onMarkAsRead,
  onDismiss
}: NotificationCardProps) {
  const getTypeIcon = () => {
    switch (type) {
      case "success": return <CheckCircle className="h-4 w-4 text-chart-2" />;
      case "warning": return <AlertCircle className="h-4 w-4 text-chart-3" />;
      case "error": return <AlertCircle className="h-4 w-4 text-destructive" />;
      default: return <Info className="h-4 w-4 text-primary" />;
    }
  };

  const getPriorityColor = () => {
    switch (priority) {
      case "high": return "bg-destructive";
      case "medium": return "bg-chart-3";
      default: return "bg-chart-1";
    }
  };

  return (
    <Card 
      className={`hover-elevate ${!isRead ? 'border-l-4 border-l-primary' : ''}`}
      data-testid={`card-notification-${id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            {getTypeIcon()}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-sm" data-testid={`text-notification-title-${id}`}>
                  {title}
                </h4>
                {!isRead && (
                  <div className="h-2 w-2 bg-primary rounded-full" />
                )}
              </div>
              
              <div className="flex items-center gap-1">
                <Badge 
                  variant="secondary" 
                  className={`text-xs text-white ${getPriorityColor()}`}
                >
                  {priority}
                </Badge>
                
                {onDismiss && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => onDismiss(id)}
                    data-testid={`button-dismiss-${id}`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">
              {message}
            </p>
            
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {timestamp}
              </p>
              
              <div className="flex items-center gap-2">
                {actionButton && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={actionButton.onClick}
                    data-testid={`button-action-${id}`}
                  >
                    {actionButton.label}
                  </Button>
                )}
                
                {!isRead && onMarkAsRead && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onMarkAsRead(id)}
                    data-testid={`button-mark-read-${id}`}
                  >
                    Mark as read
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
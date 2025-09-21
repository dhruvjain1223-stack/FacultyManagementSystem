import { NotificationCard } from '../NotificationCard';

export default function NotificationCardExample() {
  // todo: remove mock functionality
  const handleMarkAsRead = (id: string) => {
    console.log('Mark as read:', id);
  };

  const handleDismiss = (id: string) => {
    console.log('Dismiss notification:', id);
  };

  const handleAction = (action: string) => {
    console.log('Action clicked:', action);
  };

  return (
    <div className="space-y-4 p-4 max-w-2xl">
      <NotificationCard
        id="1"
        title="New Leave Request"
        message="Dr. Sarah Johnson has submitted a leave request for December 15-20, 2024. Please review and approve."
        type="info"
        priority="medium"
        timestamp="2 hours ago"
        isRead={false}
        actionButton={{
          label: "Review Request",
          onClick: () => handleAction("review")
        }}
        onMarkAsRead={handleMarkAsRead}
        onDismiss={handleDismiss}
      />
      <NotificationCard
        id="2"
        title="Course Assignment Updated"
        message="CS-301 Advanced Machine Learning has been successfully assigned to Dr. Sarah Johnson for Fall 2024 semester."
        type="success"
        priority="low"
        timestamp="1 day ago"
        isRead={true}
        onDismiss={handleDismiss}
      />
      <NotificationCard
        id="3"
        title="System Maintenance"
        message="The faculty management system will undergo scheduled maintenance on Friday, Dec 8th from 2:00 AM - 4:00 AM EST."
        type="warning"
        priority="high"
        timestamp="3 days ago"
        isRead={false}
        onMarkAsRead={handleMarkAsRead}
        onDismiss={handleDismiss}
      />
      <NotificationCard
        id="4"
        title="Document Upload Failed"
        message="Failed to upload research paper 'Machine Learning in Education.pdf'. Please check file format and size."
        type="error"
        priority="medium"
        timestamp="1 week ago"
        isRead={false}
        actionButton={{
          label: "Retry Upload",
          onClick: () => handleAction("retry")
        }}
        onMarkAsRead={handleMarkAsRead}
        onDismiss={handleDismiss}
      />
    </div>
  );
}
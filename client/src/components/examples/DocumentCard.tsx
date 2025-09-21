import { DocumentCard } from '../DocumentCard';
import facultyImage from '@assets/generated_images/Faculty_profile_placeholder_7a157a40.png';

export default function DocumentCardExample() {
  // todo: remove mock functionality
  const handleView = (id: string) => {
    console.log('View document:', id);
  };

  const handleDownload = (id: string) => {
    console.log('Download document:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete document:', id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <DocumentCard
        id="1"
        fileName="Sarah_Johnson_CV_2024.pdf"
        fileType="pdf"
        fileSize="2.3 MB"
        uploadedBy={{
          name: "Dr. Sarah Johnson",
          imageUrl: facultyImage
        }}
        uploadDate="Nov 15, 2024"
        category="resume"
        status="approved"
        description="Updated curriculum vitae including recent publications and achievements"
        onView={handleView}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />
      <DocumentCard
        id="2"
        fileName="ML_Research_Paper_2024.pdf"
        fileType="pdf"
        fileSize="5.7 MB"
        uploadedBy={{
          name: "Dr. Sarah Johnson",
          imageUrl: facultyImage
        }}
        uploadDate="Oct 28, 2024"
        category="research"
        status="pending"
        description="Research paper on advanced machine learning algorithms in educational technology"
        onView={handleView}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />
      <DocumentCard
        id="3"
        fileName="PhD_Certificate.pdf"
        fileType="pdf"
        fileSize="1.2 MB"
        uploadedBy={{
          name: "Prof. Michael Chen"
        }}
        uploadDate="Sep 10, 2024"
        category="certificate"
        status="approved"
        description="PhD in Applied Mathematics from MIT"
        onView={handleView}
        onDownload={handleDownload}
      />
      <DocumentCard
        id="4"
        fileName="Course_Syllabus_BIO101.docx"
        fileType="docx"
        fileSize="0.8 MB"
        uploadedBy={{
          name: "Dr. Emily Rodriguez"
        }}
        uploadDate="Aug 20, 2024"
        category="course-material"
        status="approved"
        description="Comprehensive syllabus for Introduction to Biology course"
        onView={handleView}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />
    </div>
  );
}
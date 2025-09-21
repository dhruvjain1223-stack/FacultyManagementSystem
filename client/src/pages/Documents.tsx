import { useState } from "react";
import { DocumentCard } from "@/components/DocumentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Filter, FileText, Upload, Download } from "lucide-react";
import facultyImage from '@assets/generated_images/Faculty_profile_placeholder_7a157a40.png';

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // todo: remove mock functionality
  const documents = [
    {
      id: "1",
      fileName: "Sarah_Johnson_CV_2024.pdf",
      fileType: "pdf",
      fileSize: "2.3 MB",
      uploadedBy: {
        name: "Dr. Sarah Johnson",
        imageUrl: facultyImage
      },
      uploadDate: "Nov 15, 2024",
      category: "resume" as const,
      status: "approved" as const,
      description: "Updated curriculum vitae including recent publications and achievements"
    },
    {
      id: "2",
      fileName: "ML_Research_Paper_2024.pdf",
      fileType: "pdf",
      fileSize: "5.7 MB",
      uploadedBy: {
        name: "Dr. Sarah Johnson",
        imageUrl: facultyImage
      },
      uploadDate: "Oct 28, 2024",
      category: "research" as const,
      status: "pending" as const,
      description: "Research paper on advanced machine learning algorithms in educational technology"
    },
    {
      id: "3",
      fileName: "PhD_Certificate.pdf",
      fileType: "pdf",
      fileSize: "1.2 MB",
      uploadedBy: {
        name: "Prof. Michael Chen"
      },
      uploadDate: "Sep 10, 2024",
      category: "certificate" as const,
      status: "approved" as const,
      description: "PhD in Applied Mathematics from MIT"
    },
    {
      id: "4",
      fileName: "Course_Syllabus_BIO101.docx",
      fileType: "docx",
      fileSize: "0.8 MB",
      uploadedBy: {
        name: "Dr. Emily Rodriguez"
      },
      uploadDate: "Aug 20, 2024",
      category: "course-material" as const,
      status: "approved" as const,
      description: "Comprehensive syllabus for Introduction to Biology course"
    },
    {
      id: "5",
      fileName: "Conference_Presentation.pptx",
      fileType: "pptx",
      fileSize: "12.4 MB",
      uploadedBy: {
        name: "Dr. James Wilson"
      },
      uploadDate: "Jul 5, 2024",
      category: "research" as const,
      status: "rejected" as const,
      description: "Quantum mechanics presentation for International Physics Conference"
    },
    {
      id: "6",
      fileName: "Teaching_Certificate.pdf",
      fileType: "pdf",
      fileSize: "1.8 MB",
      uploadedBy: {
        name: "Dr. Maria Garcia"
      },
      uploadDate: "Jun 18, 2024",
      category: "certificate" as const,
      status: "pending" as const,
      description: "Advanced Teaching Methods Certificate from Education Institute"
    }
  ];

  const handleView = (id: string) => {
    console.log('View document:', id);
  };

  const handleDownload = (id: string) => {
    console.log('Download document:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete document:', id);
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.uploadedBy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description?.toLowerCase().includes(searchTerm.toLowerCase() || "");
    const matchesCategory = categoryFilter === "all" || doc.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || doc.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categoryCounts = {
    all: documents.length,
    resume: documents.filter(d => d.category === "resume").length,
    research: documents.filter(d => d.category === "research").length,
    certificate: documents.filter(d => d.category === "certificate").length,
    "course-material": documents.filter(d => d.category === "course-material").length
  };

  const statusCounts = {
    all: documents.length,
    pending: documents.filter(d => d.status === "pending").length,
    approved: documents.filter(d => d.status === "approved").length,
    rejected: documents.filter(d => d.status === "rejected").length
  };

  const totalSize = documents.reduce((total, doc) => {
    const sizeNum = parseFloat(doc.fileSize);
    return total + sizeNum;
  }, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" data-testid="text-documents-title">
            Document Management
          </h1>
          <p className="text-muted-foreground">
            Manage faculty documents, resumes, research papers, and certificates.
          </p>
        </div>
        <Button 
          onClick={() => console.log('Upload document clicked')}
          data-testid="button-upload-document"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload Document
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold" data-testid="text-total-documents">
                  {documents.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Documents</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-chart-3 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{statusCounts.pending}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-chart-3">{statusCounts.pending}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-chart-2 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{statusCounts.approved}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-chart-2">{statusCounts.approved}</p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Download className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{totalSize.toFixed(1)}</p>
                <p className="text-sm text-muted-foreground">MB Total Size</p>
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
                placeholder="Search by filename, uploader, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-documents"
              />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex gap-2 flex-wrap">
              <span className="text-sm font-medium text-muted-foreground self-center">Category:</span>
              {Object.entries(categoryCounts).map(([category, count]) => (
                <Badge
                  key={category}
                  variant={categoryFilter === category ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setCategoryFilter(category)}
                  data-testid={`filter-category-${category}`}
                >
                  {category === "all" ? "All" : category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} ({count})
                </Badge>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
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
          </div>
        </CardContent>
      </Card>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments.map((document) => (
          <DocumentCard
            key={document.id}
            {...document}
            onView={handleView}
            onDownload={handleDownload}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredDocuments.length === 0 && (
        <Card className="py-12">
          <CardContent className="text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No documents found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filters to find documents.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
"use client";

import { useState } from "react";
import { FileText, Plus, Download, Eye, Edit, Trash2, File, FileSpreadsheet, FileImage } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DocumentGeneratorPage() {
  const [showCreateDocument, setShowCreateDocument] = useState(false);
  const [newDocument, setNewDocument] = useState({
    title: "",
    type: "",
    clientName: "",
    description: ""
  });

  const [documents] = useState([
    {
      id: "DOC-001",
      title: "Q1 Sales Proposal",
      type: "proposal",
      clientName: "Acme Corporation",
      description: "Software development proposal for Q1 2024",
      createdDate: "2024-01-15",
      status: "completed",
      size: "2.3 MB"
    },
    {
      id: "DOC-002",
      title: "Service Agreement Contract",
      type: "contract",
      clientName: "TechStart Inc.",
      description: "Annual service agreement contract",
      createdDate: "2024-01-20",
      status: "draft",
      size: "1.8 MB"
    },
    {
      id: "DOC-003",
      title: "Monthly Report - February",
      type: "report",
      clientName: "Internal",
      description: "Monthly performance and analytics report",
      createdDate: "2024-02-01",
      status: "completed",
      size: "3.1 MB"
    },
    {
      id: "DOC-004",
      title: "Invoice Template",
      type: "invoice",
      clientName: "Template",
      description: "Standard invoice template for clients",
      createdDate: "2024-01-10",
      status: "template",
      size: "0.5 MB"
    }
  ]);

  const handleCreateDocument = () => {
    if (newDocument.title && newDocument.type && newDocument.clientName) {
      // In a real app, this would create the document
      console.log("Creating document:", newDocument);
      setNewDocument({ title: "", type: "", clientName: "", description: "" });
      setShowCreateDocument(false);
    }
  };

  const getDocumentIcon = (type) => {
    switch (type) {
      case "proposal": return <FileText className="w-5 h-5 text-blue-600" />;
      case "contract": return <File className="w-5 h-5 text-green-600" />;
      case "report": return <FileSpreadsheet className="w-5 h-5 text-purple-600" />;
      case "invoice": return <FileImage className="w-5 h-5 text-orange-600" />;
      default: return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "text-green-600 bg-green-100";
      case "draft": return "text-yellow-600 bg-yellow-100";
      case "template": return "text-blue-600 bg-blue-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const documentTypes = [
    { value: "proposal", label: "Proposal", description: "Business proposals and quotes" },
    { value: "contract", label: "Contract", description: "Service agreements and contracts" },
    { value: "report", label: "Report", description: "Analytics and performance reports" },
    { value: "invoice", label: "Invoice", description: "Billing and payment documents" },
    { value: "presentation", label: "Presentation", description: "Slides and presentations" },
    { value: "letter", label: "Letter", description: "Formal letters and communications" }
  ];

  const totalDocuments = documents.length;
  const completedDocuments = documents.filter(doc => doc.status === "completed").length;
  const draftDocuments = documents.filter(doc => doc.status === "draft").length;

  return (
    <div className="min-h-screen bg-white">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#0000000d_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none ml-64" />

      {/* Main content */}
      <div className="relative ml-64">
        <div className="pt-6 pb-8 px-4">
          <div className="mx-auto w-full" style={{ maxWidth: '1200px' }}>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">Document Generator</h1>
                  <p className="text-gray-600">Generate proposals, contracts, and reports automatically</p>
                </div>
              </div>
              <Button 
                onClick={() => setShowCreateDocument(true)}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Document
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Documents</p>
                    <p className="text-2xl font-semibold text-gray-900">{totalDocuments}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Completed</p>
                    <p className="text-2xl font-semibold text-green-600">{completedDocuments}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <File className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Drafts</p>
                    <p className="text-2xl font-semibold text-yellow-600">{draftDocuments}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                    <Edit className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Document Types */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Document Types</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {documentTypes.map((type) => (
                  <div key={type.value} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      {getDocumentIcon(type.value)}
                      <h3 className="font-semibold text-gray-900">{type.label}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Create Document Modal */}
            {showCreateDocument && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Document</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Document Title</label>
                      <Input
                        type="text"
                        placeholder="Document Title"
                        value={newDocument.title}
                        onChange={(e) => setNewDocument({...newDocument, title: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={newDocument.type}
                        onChange={(e) => setNewDocument({...newDocument, type: e.target.value})}
                      >
                        <option value="">Select Document Type</option>
                        {documentTypes.map((type) => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Client Name</label>
                      <Input
                        type="text"
                        placeholder="Client Name"
                        value={newDocument.clientName}
                        onChange={(e) => setNewDocument({...newDocument, clientName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <Input
                        type="text"
                        placeholder="Document description"
                        value={newDocument.description}
                        onChange={(e) => setNewDocument({...newDocument, description: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <Button 
                      onClick={handleCreateDocument}
                      className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                    >
                      Create Document
                    </Button>
                    <Button 
                      onClick={() => setShowCreateDocument(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Documents Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Recent Documents</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Document</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {documents.map((document) => (
                      <tr key={document.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                              {getDocumentIcon(document.type)}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{document.title}</div>
                              <div className="text-sm text-gray-500">{document.description}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                            {document.type.charAt(0).toUpperCase() + document.type.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {document.clientName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(document.status)}`}>
                            {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {document.size}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(document.createdDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


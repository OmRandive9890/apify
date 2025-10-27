"use client";

import { useState } from "react";
import { Users, Search, Mail, Phone, MapPin, Building, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactFinderPage() {
  const [personName, setPersonName] = useState("");
  const [company, setCompany] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!personName.trim()) {
      setError("Please enter a person's name");
      return;
    }

    setIsSearching(true);
    setError("");
    
    // Simulate search process
    setTimeout(() => {
      setIsSearching(false);
      setSearchResults([
        {
          name: personName,
          title: "Senior Marketing Manager",
          company: company || "Tech Corp Inc.",
          email: "john.doe@techcorp.com",
          phone: "+1 (555) 123-4567",
          linkedin: "https://linkedin.com/in/johndoe",
          location: "San Francisco, CA",
          verified: true
        },
        {
          name: personName,
          title: "Marketing Director",
          company: company || "Digital Solutions LLC",
          email: "j.doe@digitalsolutions.com",
          phone: "+1 (555) 987-6543",
          linkedin: "https://linkedin.com/in/johndoe-marketing",
          location: "New York, NY",
          verified: false
        }
      ]);
    }, 2500);
  };

  const handleExportContact = (contact) => {
    const contactData = {
      name: contact.name,
      title: contact.title,
      company: contact.company,
      email: contact.email,
      phone: contact.phone,
      linkedin: contact.linkedin,
      location: contact.location
    };
    
    const dataStr = JSON.stringify(contactData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${contact.name.replace(/\s+/g, '-').toLowerCase()}-contact.json`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#0000000d_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none ml-64" />

      {/* Main content */}
      <div className="relative ml-64">
        <div className="pt-6 pb-8 px-4">
          <div className="mx-auto w-full" style={{ maxWidth: '1200px' }}>
            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-gray-900">Contact Finder</h1>
                <p className="text-gray-600">Find and verify contact information for prospects</p>
              </div>
            </div>

            {/* Search Section */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Search for Contacts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Person's Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={personName}
                    onChange={(e) => setPersonName(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company (Optional)
                  </label>
                  <Input
                    type="text"
                    placeholder="Tech Corp Inc."
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full"
                  />
                </div>
              </div>
              <Button 
                onClick={handleSearch} 
                disabled={isSearching}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isSearching ? (
                  <>
                    <Search className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Find Contacts
                  </>
                )}
              </Button>
              {error && (
                <div className="flex items-center gap-2 mt-3 text-red-600">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
            </div>

            {/* Results Section */}
            {searchResults && (
              <div className="space-y-4 mb-8">
                <h2 className="text-xl font-semibold text-gray-900">Search Results ({searchResults.length})</h2>
                {searchResults.map((contact, index) => (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          <span className="text-white font-semibold text-lg">
                            {contact.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{contact.name}</h3>
                          <p className="text-gray-600">{contact.title}</p>
                          <p className="text-sm text-gray-500">{contact.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {contact.verified ? (
                          <span className="flex items-center gap-1 text-green-600 text-sm">
                            <CheckCircle className="w-4 h-4" />
                            Verified
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-orange-600 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            Unverified
                          </span>
                        )}
                        <Button 
                          onClick={() => handleExportContact(contact)}
                          variant="outline"
                          size="sm"
                        >
                          Export
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{contact.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{contact.phone}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{contact.location}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Building className="w-4 h-4 text-gray-400" />
                          <a 
                            href={contact.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 hover:underline"
                          >
                            LinkedIn Profile
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-3">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Verified Contacts</h3>
                <p className="text-sm text-gray-600">Get verified email addresses and phone numbers</p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Bulk Search</h3>
                <p className="text-sm text-gray-600">Search for multiple contacts at once</p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mb-3">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Export Ready</h3>
                <p className="text-sm text-gray-600">Export contacts to CSV or integrate with CRM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


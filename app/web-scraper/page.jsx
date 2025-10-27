"use client";

import { useState } from "react";
import { Globe, Search, Download, Settings, Play, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WebScraperPage() {
  const [url, setUrl] = useState("");
  const [isScraping, setIsScraping] = useState(false);
  const [scrapedData, setScrapedData] = useState(null);
  const [error, setError] = useState("");

  const handleScrape = async () => {
    if (!url) {
      setError("Please enter a valid URL");
      return;
    }

    setIsScraping(true);
    setError("");
    
    // Simulate scraping process
    setTimeout(() => {
      setIsScraping(false);
      setScrapedData({
        title: "Sample Website Title",
        description: "This is a sample description extracted from the website.",
        links: [
          "https://example.com/page1",
          "https://example.com/page2",
          "https://example.com/page3"
        ],
        images: [
          "https://example.com/image1.jpg",
          "https://example.com/image2.jpg"
        ],
        text: "Sample text content extracted from the website..."
      });
    }, 3000);
  };

  const handleDownload = () => {
    if (scrapedData) {
      const dataStr = JSON.stringify(scrapedData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'scraped-data.json';
      link.click();
    }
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
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-gray-900">Web Scraper</h1>
                <p className="text-gray-600">Extract data from websites and online sources</p>
              </div>
            </div>

            {/* Input Section */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Enter Website URL</h2>
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    type="url"
                    placeholder="https://example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Button 
                  onClick={handleScrape} 
                  disabled={isScraping}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                >
                  {isScraping ? (
                    <>
                      <Play className="w-4 h-4 mr-2 animate-spin" />
                      Scraping...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Start Scraping
                    </>
                  )}
                </Button>
              </div>
              {error && (
                <div className="flex items-center gap-2 mt-3 text-red-600">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
            </div>

            {/* Results Section */}
            {scrapedData && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Scraped Data</h2>
                  <Button onClick={handleDownload} variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download JSON
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Title</h3>
                    <p className="text-gray-700">{scrapedData.title}</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-700">{scrapedData.description}</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Links Found ({scrapedData.links.length})</h3>
                    <ul className="space-y-1">
                      {scrapedData.links.map((link, index) => (
                        <li key={index} className="text-sm text-blue-600 hover:underline">
                          <a href={link} target="_blank" rel="noopener noreferrer">
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Images Found ({scrapedData.images.length})</h3>
                    <ul className="space-y-1">
                      {scrapedData.images.map((image, index) => (
                        <li key={index} className="text-sm text-gray-700">
                          {image}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Text Content</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{scrapedData.text}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Features Section */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
                  <Settings className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Customizable</h3>
                <p className="text-sm text-gray-600">Configure what data to extract from each website</p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Reliable</h3>
                <p className="text-sm text-gray-600">Handles various website structures and formats</p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-3">
                  <Download className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Export Ready</h3>
                <p className="text-sm text-gray-600">Download data in JSON, CSV, or other formats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


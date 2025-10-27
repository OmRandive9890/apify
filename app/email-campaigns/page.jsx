"use client";

import { useState } from "react";
import { Mail, Plus, Send, Users, BarChart3, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function EmailCampaignsPage() {
  const [showCreateCampaign, setShowCreateCampaign] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    name: "",
    subject: "",
    recipientCount: "",
    template: ""
  });

  const [campaigns] = useState([
    {
      id: "CAMP-001",
      name: "Q1 Product Launch",
      subject: "Introducing Our New Product Line",
      recipientCount: 2500,
      sentDate: "2024-01-15",
      openRate: 24.5,
      clickRate: 8.2,
      status: "sent"
    },
    {
      id: "CAMP-002",
      name: "Newsletter - February",
      subject: "Monthly Newsletter: Industry Updates",
      recipientCount: 1800,
      sentDate: "2024-02-01",
      openRate: 18.7,
      clickRate: 5.9,
      status: "sent"
    },
    {
      id: "CAMP-003",
      name: "Follow-up Campaign",
      subject: "Don't Miss Out - Limited Time Offer",
      recipientCount: 3200,
      sentDate: null,
      openRate: null,
      clickRate: null,
      status: "draft"
    }
  ]);

  const handleCreateCampaign = () => {
    if (newCampaign.name && newCampaign.subject && newCampaign.recipientCount) {
      // In a real app, this would create the campaign
      console.log("Creating campaign:", newCampaign);
      setNewCampaign({ name: "", subject: "", recipientCount: "", template: "" });
      setShowCreateCampaign(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "sent": return "text-green-600 bg-green-100";
      case "draft": return "text-yellow-600 bg-yellow-100";
      case "scheduled": return "text-blue-600 bg-blue-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const totalRecipients = campaigns.reduce((sum, campaign) => sum + campaign.recipientCount, 0);
  const sentCampaigns = campaigns.filter(camp => camp.status === "sent").length;
  const avgOpenRate = campaigns.filter(camp => camp.openRate).reduce((sum, camp) => sum + camp.openRate, 0) / campaigns.filter(camp => camp.openRate).length;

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
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">Email Campaigns</h1>
                  <p className="text-gray-600">Create and send personalized email campaigns</p>
                </div>
              </div>
              <Button 
                onClick={() => setShowCreateCampaign(true)}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Recipients</p>
                    <p className="text-2xl font-semibold text-gray-900">{totalRecipients.toLocaleString()}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Campaigns Sent</p>
                    <p className="text-2xl font-semibold text-green-600">{sentCampaigns}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <Send className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Avg Open Rate</p>
                    <p className="text-2xl font-semibold text-purple-600">{avgOpenRate ? avgOpenRate.toFixed(1) : 0}%</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Draft Campaigns</p>
                    <p className="text-2xl font-semibold text-yellow-600">{campaigns.filter(camp => camp.status === "draft").length}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                    <Edit className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Create Campaign Modal */}
            {showCreateCampaign && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Campaign</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Name</label>
                      <Input
                        type="text"
                        placeholder="Campaign Name"
                        value={newCampaign.name}
                        onChange={(e) => setNewCampaign({...newCampaign, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subject Line</label>
                      <Input
                        type="text"
                        placeholder="Email Subject"
                        value={newCampaign.subject}
                        onChange={(e) => setNewCampaign({...newCampaign, subject: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Count</label>
                      <Input
                        type="number"
                        placeholder="Number of recipients"
                        value={newCampaign.recipientCount}
                        onChange={(e) => setNewCampaign({...newCampaign, recipientCount: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        value={newCampaign.template}
                        onChange={(e) => setNewCampaign({...newCampaign, template: e.target.value})}
                      >
                        <option value="">Select Template</option>
                        <option value="newsletter">Newsletter</option>
                        <option value="promotional">Promotional</option>
                        <option value="follow-up">Follow-up</option>
                        <option value="welcome">Welcome</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <Button 
                      onClick={handleCreateCampaign}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    >
                      Create Campaign
                    </Button>
                    <Button 
                      onClick={() => setShowCreateCampaign(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Campaigns Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Email Campaigns</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recipients</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Open Rate</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Click Rate</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sent Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {campaigns.map((campaign) => (
                      <tr key={campaign.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                            <div className="text-sm text-gray-500">{campaign.subject}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {campaign.recipientCount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {campaign.openRate ? `${campaign.openRate}%` : "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {campaign.clickRate ? `${campaign.clickRate}%` : "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                            {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {campaign.sentDate ? new Date(campaign.sentDate).toLocaleDateString() : "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            {campaign.status === "draft" && (
                              <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700">
                                <Send className="w-4 h-4" />
                              </Button>
                            )}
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


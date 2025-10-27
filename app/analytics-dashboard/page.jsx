"use client";

import { useState } from "react";
import { BarChart3, TrendingUp, Users, DollarSign, Calendar, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AnalyticsDashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [selectedMetric, setSelectedMetric] = useState("revenue");

  // Sample data - in a real app, this would come from an API
  const analyticsData = {
    revenue: {
      total: 125000,
      change: 12.5,
      trend: "up",
      chartData: [
        { month: "Jan", value: 85000 },
        { month: "Feb", value: 92000 },
        { month: "Mar", value: 105000 },
        { month: "Apr", value: 118000 },
        { month: "May", value: 125000 }
      ]
    },
    users: {
      total: 2847,
      change: 8.2,
      trend: "up",
      chartData: [
        { month: "Jan", value: 2100 },
        { month: "Feb", value: 2300 },
        { month: "Mar", value: 2500 },
        { month: "Apr", value: 2700 },
        { month: "May", value: 2847 }
      ]
    },
    conversions: {
      total: 15.8,
      change: -2.1,
      trend: "down",
      chartData: [
        { month: "Jan", value: 18.2 },
        { month: "Feb", value: 17.5 },
        { month: "Mar", value: 16.8 },
        { month: "Apr", value: 16.1 },
        { month: "May", value: 15.8 }
      ]
    }
  };

  const topPages = [
    { page: "/dashboard", views: 12500, bounceRate: 32.5 },
    { page: "/web-scraper", views: 8900, bounceRate: 28.1 },
    { page: "/contact-finder", views: 7200, bounceRate: 35.2 },
    { page: "/billing-payments", views: 5600, bounceRate: 42.8 },
    { page: "/email-campaigns", views: 4800, bounceRate: 38.9 }
  ];

  const recentActivity = [
    { action: "New user registered", user: "john.doe@example.com", time: "2 minutes ago" },
    { action: "Invoice created", user: "INV-005", time: "15 minutes ago" },
    { action: "Email campaign sent", user: "Q1 Newsletter", time: "1 hour ago" },
    { action: "Document generated", user: "Sales Proposal", time: "2 hours ago" },
    { action: "Contact found", user: "Jane Smith", time: "3 hours ago" }
  ];

  const currentData = analyticsData[selectedMetric];

  const formatValue = (value, metric) => {
    switch (metric) {
      case "revenue":
        return `$${value.toLocaleString()}`;
      case "users":
        return value.toLocaleString();
      case "conversions":
        return `${value}%`;
      default:
        return value;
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
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">Analytics Dashboard</h1>
                  <p className="text-gray-600">Visualize sales data and performance metrics</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="1y">Last year</option>
                </select>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-semibold text-gray-900">{formatValue(analyticsData.revenue.total, "revenue")}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600">+{analyticsData.revenue.change}%</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Users</p>
                    <p className="text-2xl font-semibold text-gray-900">{formatValue(analyticsData.users.total, "users")}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600">+{analyticsData.users.change}%</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Conversion Rate</p>
                    <p className="text-2xl font-semibold text-gray-900">{formatValue(analyticsData.conversions.total, "conversions")}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                      <span className="text-sm text-red-600">{analyticsData.conversions.change}%</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Performance Overview</h2>
                  <select 
                    className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    value={selectedMetric}
                    onChange={(e) => setSelectedMetric(e.target.value)}
                  >
                    <option value="revenue">Revenue</option>
                    <option value="users">Users</option>
                    <option value="conversions">Conversions</option>
                  </select>
                </div>
                <div className="h-64 flex items-end justify-between gap-2">
                  {currentData.chartData.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                      <div 
                        className="bg-gradient-to-t from-teal-500 to-blue-500 rounded-t w-8 transition-all duration-500 hover:from-teal-600 hover:to-blue-600"
                        style={{ height: `${(item.value / Math.max(...currentData.chartData.map(d => d.value))) * 200}px` }}
                      ></div>
                      <span className="text-xs text-gray-600">{item.month}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    {selectedMetric === "revenue" && "Monthly revenue growth"}
                    {selectedMetric === "users" && "User acquisition over time"}
                    {selectedMetric === "conversions" && "Conversion rate trends"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Pages</h2>
                <div className="space-y-3">
                  {topPages.map((page, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{page.page}</p>
                        <p className="text-sm text-gray-600">{page.views.toLocaleString()} views</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{page.bounceRate}%</p>
                        <p className="text-xs text-gray-600">bounce rate</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-teal-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.user}</p>
                      </div>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

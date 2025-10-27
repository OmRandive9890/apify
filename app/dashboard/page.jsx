import { Search, Globe, Users, CreditCard, Mail, FileText, BarChart3 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const cards = [
    {
      icon: Globe,
      title: "Web Scraper",
      description: "Extract data from websites and online sources. Automate data collection for leads and market research.",
      users: "124K",
      rating: "4.6",
      gradient: "from-blue-500 to-cyan-500",
      href: "/web-scraper"
    },
    {
      icon: Users,
      title: "Contact Finder",
      description: "Find and verify contact information for prospects. Build comprehensive contact databases effortlessly.",
      users: "98K",
      rating: "4.8",
      gradient: "from-purple-500 to-pink-500",
      href: "/contact-finder"
    },
    {
      icon: CreditCard,
      title: "Billing & Payments",
      description: "Manage invoices, payments, and subscriptions. Track revenue and automate payment workflows.",
      users: "156K",
      rating: "4.7",
      gradient: "from-green-500 to-emerald-500",
      href: "/billing-payments"
    },
    {
      icon: Mail,
      title: "Email Campaigns",
      description: "Create and send personalized email campaigns. Track engagement and optimize your outreach strategy.",
      users: "87K",
      rating: "4.5",
      gradient: "from-orange-500 to-red-500",
      href: "/email-campaigns"
    },
    {
      icon: FileText,
      title: "Document Generator",
      description: "Generate proposals, contracts, and reports automatically. Streamline your document workflows.",
      users: "64K",
      rating: "4.4",
      gradient: "from-indigo-500 to-purple-500",
      href: "/document-generator"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Visualize sales data and performance metrics. Make data-driven decisions with real-time insights.",
      users: "112K",
      rating: "4.9",
      gradient: "from-teal-500 to-blue-500",
      href: "/analytics-dashboard"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#0000000d_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none ml-64" />

      {/* Main content with proper spacing for sidebar */}
      <div className="relative ml-64">
        {/* heading + search centered at top */}
        <div className="pt-6 pb-8 px-4">
          <div className="mx-auto w-full" style={{ maxWidth: '1200px' }}>
            <div className="flex flex-col items-center">
              <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900">
                Dashboard
              </h1>

              <div className="mt-4">
                <div className="flex items-center bg-white shadow-md rounded-lg px-4 py-3 w-80 sm:w-96 border border-gray-100">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for Actors"
                    className="flex-1 outline-none ml-3 text-gray-700 placeholder-gray-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="px-4 pb-12">
          <div className="mx-auto w-full" style={{ maxWidth: '1200px' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                  <Link key={index} href={card.href}>
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer">
                      {/* Card Content */}
                      <div className="p-6">
                        {/* Icon with gradient background */}
                        <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {card.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                          {card.description}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-1 text-gray-600">
                            <Users className="w-4 h-4" />
                            <span className="text-sm font-medium">{card.users}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                            <span className="text-sm font-medium text-gray-900">{card.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";
import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  User,
  Search,
  ShoppingBag,
  Home,
  Code,
  Play,
  Bookmark,
  Puzzle,
  Calendar,
  Box,
  BarChart2,
  MessageCircle,
  Globe,
  Database,
  Cpu,
  DollarSign,
  ChevronDown,
} from "lucide-react";

const AppSidebar = () => {
  const [devOpen, setDevOpen] = React.useState(true);
  const { open } = useSidebar();

  return (
    <aside className={`w-64 bg-white border-r h-screen flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
          <div>
            <div className="text-sm font-medium">Om</div>
            <div className="text-xs text-gray-500">Personal</div>
          </div>
        </div>

        <div className="mt-3">
          <div className="relative">
            <input
              className="w-full rounded-md border px-3 py-1 text-sm pl-8"
              placeholder="Search..."
            />
            <Search className="absolute left-2 top-1.5 w-4 h-4 text-gray-400" />
          </div>
          <div className="mt-3 text-xs text-gray-600">Get started</div>
          <div className="mt-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-black rounded-full" style={{ width: "25%" }} />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <Sidebar className="p-3">
          <SidebarHeader>
            <div className="flex items-center gap-2 px-1 py-2">
              <ShoppingBag className="w-4 h-4" />
              <div className="text-sm font-medium">Apify Store</div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50">
                      <Home className="w-4 h-4" />
                      <span>Home</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50">
                      <Code className="w-4 h-4" />
                      <span>Actors</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50">
                      <Play className="w-4 h-4" />
                      <span>Runs</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50">
                      <Bookmark className="w-4 h-4" />
                      <span>Saved tasks</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50">
                      <Puzzle className="w-4 h-4" />
                      <span>Integrations</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50">
                      <Calendar className="w-4 h-4" />
                      <span>Schedules</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>

            <div className="px-2 mt-4">
              <button
                onClick={() => setDevOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-2 px-2 py-2 text-sm rounded-md hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <Box className="w-4 h-4" />
                  <span>Development</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${devOpen ? "rotate-180" : ""}`} />
              </button>

              {devOpen && (
                <div className="mt-2">
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50 text-sm">
                          <Code className="w-4 h-4" />
                          <span>My Actors</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50 text-sm">
                          <BarChart2 className="w-4 h-4" />
                          <span>Insights</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50 text-sm">
                          <MessageCircle className="w-4 h-4" />
                          <span>Messaging</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50 text-sm">
                          <Globe className="w-4 h-4" />
                          <span>Proxy</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50 text-sm">
                          <Database className="w-4 h-4" />
                          <span>Storage</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </div>
              )}
            </div>
          </SidebarContent>

          <SidebarFooter>
            <div className="px-3 py-3 border-t">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <div>RAM</div>
                </div>
                <div>0 MB / 8 GB</div>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <div>Usage</div>
                </div>
                <div>$0.00 / $5.00</div>
              </div>

              <button className="mt-3 w-full rounded-md bg-white border px-3 py-1 text-sm">
                Upgrade to Starter
              </button>

              <div className="mt-3 flex items-center justify-center text-gray-400">
                <div className="text-xs">Apify</div>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
      </div>
    </aside>
  );
};

export default AppSidebar;

import { Search } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* dotted background */}
  <div className="absolute inset-0 bg-[radial-gradient(#0000000d_1px,transparent_1px)] bg-size-[20px_20px] pointer-events-none" />

      {/* heading + search centered at top */}
      <div className="absolute left-1/2 top-6 -translate-x-1/2 z-10 w-full px-4">
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex flex-col items-center">
            <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900">
              Dashboard
            </h1>

            <div className="mt-4">
              <div className="flex items-center bg-white shadow-md rounded-md px-4 py-3 w-80 sm:w-96">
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

      {/* page content placeholder */}
      <div className="relative z-10 p-8 pt-36">
        <p className="text-gray-600">Welcome to your CRM workspace. Add dashboard widgets here.</p>
      </div>
    </div>
  );
}

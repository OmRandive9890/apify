import { SignedOut, SignedIn, SignInButton, SignUpButton } from "@clerk/nextjs";
import RedirectToDashboard from "@/components/auth/RedirectToDashboard";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-3xl w-full px-6 py-16">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">Your CRM workplace</h1>
          <p className="mt-4 text-gray-600">Manage customers, runs and automations in one place.</p>

          <SignedOut>
            <div className="mt-8 flex items-center justify-center gap-4">
              <SignInButton>
                <button className="px-5 py-3 rounded-md bg-white border text-gray-800 font-medium hover:shadow-lg">
                  Sign in
                </button>
              </SignInButton>

              <SignUpButton>
                <button className="px-5 py-3 rounded-md bg-[#6c47ff] text-white font-medium hover:bg-[#5b3ce0]">
                  Create account
                </button>
              </SignUpButton>
            </div>
          </SignedOut>

          <SignedIn>
            <RedirectToDashboard />
          </SignedIn>
        </div>
      </div>
    </div>
  );
}
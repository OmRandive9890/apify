"use client";

import { useState } from "react";
import { SignedOut, SignedIn, SignInButton, SignUpButton } from "@clerk/nextjs";
import RedirectToDashboard from "@/components/auth/RedirectToDashboard";
import RoleSelection from "@/components/role-selection";
import SubscriptionPopup from "@/components/subscription-popup";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    
    // If User role is selected, show subscription popup
    if (role.id === "user") {
      setShowSubscriptionPopup(true);
    } else {
      // For Employee and Company Admin, redirect to sign-in/sign-up
      // This will be handled by the existing Clerk components
      setShowRoleSelection(false);
    }
  };

  const handlePlanSelect = (plan) => {
    if (plan.id === "normal") {
      // Redirect to normal sign-in/sign-up
      setShowSubscriptionPopup(false);
      setShowRoleSelection(false);
    }
    // For paid version, we keep it as dummy (no action)
  };

  const handleBackToHome = () => {
    setShowRoleSelection(false);
    setShowSubscriptionPopup(false);
    setSelectedRole(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-white">
      <SignedOut>
        {!showRoleSelection && !showSubscriptionPopup ? (
          // Landing page
          <div className="flex items-center justify-center min-h-screen px-6">
            <div className="max-w-3xl w-full text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Your CRM workplace
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Manage customers, runs and automations in one place.
              </p>
              
              <div className="space-y-4">
                {!selectedRole && (
                  <Button 
                    onClick={() => setShowRoleSelection(true)}
                    className="w-full sm:w-auto px-8 py-4 text-lg bg-[#6c47ff] hover:bg-[#5b3ce0] text-white font-medium"
                  >
                    Get Started
                  </Button>
                )}
                
                <div className="flex items-center justify-center gap-4 mt-6">
                  <SignInButton>
                    <Button variant="outline" className="px-6 py-3">
                      Sign in
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button className="px-6 py-3 bg-[#6c47ff] hover:bg-[#5b3ce0] text-white">
                      Create account
                    </Button>
                  </SignUpButton>
                </div>
              </div>
            </div>
          </div>
        ) : showRoleSelection ? (
          // Role selection page
          <div className="py-8">
            <div className="max-w-4xl mx-auto px-6">
              <div className="flex items-center mb-8">
                <Button 
                  variant="ghost" 
                  onClick={handleBackToHome}
                  className="mr-4"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">Choose Your Role</h1>
              </div>
              <RoleSelection onRoleSelect={handleRoleSelect} />
            </div>
          </div>
        ) : null}
        
        {/* Subscription popup */}
        <SubscriptionPopup 
          isOpen={showSubscriptionPopup}
          onClose={() => setShowSubscriptionPopup(false)}
          onPlanSelect={handlePlanSelect}
        />
      </SignedOut>

      <SignedIn>
        <RedirectToDashboard />
      </SignedIn>
    </div>
  );
}
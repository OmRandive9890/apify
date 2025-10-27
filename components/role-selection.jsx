"use client";

import { useState } from "react";
import { User, Building2, Users, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const roles = [
  {
    id: "user",
    title: "User",
    description: "Individual user with basic features",
    icon: User,
    features: ["Basic CRM features", "Contact management", "Email campaigns"],
    color: "bg-blue-50 border-blue-200 hover:bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    id: "employee",
    title: "Employee",
    description: "Team member with enhanced access",
    icon: Users,
    features: ["All User features", "Team collaboration", "Advanced analytics"],
    color: "bg-green-50 border-green-200 hover:bg-green-100",
    iconColor: "text-green-600"
  },
  {
    id: "company-admin",
    title: "Company Admin",
    description: "Full administrative access",
    icon: Building2,
    features: ["All Employee features", "User management", "Billing & settings"],
    color: "bg-purple-50 border-purple-200 hover:bg-purple-100",
    iconColor: "text-purple-600"
  }
];

export default function RoleSelection({ onRoleSelect }) {
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleClick = (role) => {
    setSelectedRole(role);
    onRoleSelect(role);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Role</h2>
        <p className="text-gray-600 text-lg">Select the role that best describes your needs</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {roles.map((role) => {
          const IconComponent = role.icon;
          const isSelected = selectedRole?.id === role.id;
          
          return (
            <Card 
              key={role.id}
              className={`cursor-pointer transition-all duration-200 ${role.color} ${
                isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
              }`}
              onClick={() => handleRoleClick(role)}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 rounded-full bg-white shadow-sm">
                  <IconComponent className={`w-8 h-8 ${role.iconColor}`} />
                </div>
                <CardTitle className="text-xl font-semibold">{role.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {role.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {role.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-500 mr-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 flex items-center justify-center">
                  <Button 
                    variant={isSelected ? "default" : "outline"}
                    className={`w-full ${isSelected ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Selected
                      </>
                    ) : (
                      <>
                        Select Role
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
